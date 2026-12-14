const assert = require("node:assert/strict");
const { readFileSync, existsSync } = require("node:fs");
const { join, dirname, resolve } = require("node:path");
const { test } = require("node:test");
const vm = require("node:vm");

const raiz = join(__dirname, "..");
const leer = (ruta) => readFileSync(join(raiz, ruta), "utf8");

function elemento() {
  return {
    children: [], eventos: {}, textContent: "", hidden: false, disabled: false,
    setAttribute() {},
    append(...hijos) { this.children.push(...hijos); },
    addEventListener(tipo, funcion) { this.eventos[tipo] = funcion; },
    remove() { this.eliminado = true; },
    attachShadow(opciones) { this.modo = opciones.mode; this.sombra = elemento(); return this.sombra; },
  };
}

function aviso({ hayPiP = true, oculta = false, respuesta = true } = {}) {
  const video = elemento();
  const raizDocumento = elemento();
  const mensajes = [];
  const resultado = vm.runInNewContext(leer("presentacion/avisoPiP.js"), {
    document: {
      pictureInPictureElement: hayPiP ? video : null,
      hidden: oculta,
      createElement: elemento,
      documentElement: raizDocumento,
    },
    CSSStyleSheet: class { replaceSync() {} },
    chrome: { runtime: { async sendMessage(mensaje) {
      mensajes.push(mensaje.tipo);
      return respuesta;
    } } },
  });
  return { resultado, video, raizDocumento, mensajes };
}

test("las páginas tienen recursos locales existentes y scripts externos", () => {
  const paginas = ["presentacion/guiaPiP.html", "presentacion/accesoPiP.html", "pruebas/video.html", "docs/index.html", "docs/privacidad.html"];
  for (const ruta of paginas) {
    const html = leer(ruta);
    for (const [, referencia] of html.matchAll(/\b(?:href|src)="([^"#]+)"/g)) {
      if (/^[a-z]+:/i.test(referencia)) continue;
      assert.ok(existsSync(resolve(raiz, dirname(ruta), referencia)), referencia);
    }
    assert.doesNotMatch(html, /<style\b|<script\s*>/i);
  }
});

test("Chromium y Firefox cargan el mismo script de la extensión", () => {
  const { background } = JSON.parse(leer("manifest.json"));
  assert.equal(background.service_worker, "presentacion/accion.js");
  assert.deepEqual(background.scripts, [background.service_worker]);
  assert.ok(existsSync(join(raiz, background.service_worker)));
});

test("la guía y la mesa de pruebas comparten cabecera, pie y hoja de estilos base", () => {
  function elementosComunes(ruta) {
    const html = leer(ruta);
    const cabecera = html.match(/<header\b[\s\S]*?<\/header>/)?.[0];
    const pie = html.match(/<footer\b[\s\S]*?<\/footer>/)?.[0];
    const hojaBase = html.match(/href="([^"]*\btabinet\.css)"/)?.[1];
    assert.ok(cabecera && pie && hojaBase, ruta);
    return {
      cabecera: cabecera.replace(/<h1>[^<]+<\/h1>/, "<h1></h1>").replace(/\s+/g, " "),
      pie: pie.replace(/\s+/g, " "),
      hojaBase: resolve(raiz, dirname(ruta), hojaBase),
    };
  }

  assert.deepEqual(elementosComunes("presentacion/guiaPiP.html"), elementosComunes("pruebas/video.html"));
});

test("el aviso no se inyecta sin PiP o con el documento oculto", () => {
  for (const opciones of [{ hayPiP: false }, { oculta: true }]) {
    const escenario = aviso(opciones);
    assert.equal(escenario.resultado, false);
    assert.equal(escenario.raizDocumento.children.length, 0);
  }
});

test("el aviso real devuelve true, conserva Shadow DOM cerrado y se retira al salir de PiP", () => {
  const escenario = aviso();
  assert.equal(escenario.resultado, true);
  const [host] = escenario.raizDocumento.children;
  assert.equal(host.modo, "closed");
  escenario.video.eventos.leavepictureinpicture();
  assert.equal(host.eliminado, true);
});

async function abrirGuia({ navegador = {}, protocolo = "chrome-extension:" } = {}) {
  const estado = elemento();
  const lista = elemento();
  const titulo = { ...elemento(), textContent: "PiP automático" };
  const automaticoGeneral = elemento();
  const automaticoBrave = { ...elemento(), hidden: true };
  const enlaceAtajos = elemento();
  const pasosAtajos = elemento();
  const atajosGenerales = elemento();
  const atajosNavegador = { ...elemento(), hidden: true };
  const selectores = {
    "#t-automatico": titulo,
    "[data-automatico-general]": automaticoGeneral,
    "[data-atajos-estado]": estado,
    "[data-atajos-lista]": lista,
    "[data-atajos-enlace]": enlaceAtajos,
    "[data-atajos-pasos]": pasosAtajos,
    "[data-atajos-generales]": atajosGenerales,
    "[data-atajos-navegador]": atajosNavegador,
  };
  const manifiesto = JSON.parse(leer("manifest.json"));
  const contexto = vm.createContext({
    navigator: { userAgent: "", ...navegador },
    location: { protocol: protocolo },
    document: {
      querySelector: (selector) => selectores[selector],
      querySelectorAll: (selector) => selector === "[data-automatico-brave]" ? [automaticoBrave] : [],
      createElement: elemento,
    },
    chrome: {
      runtime: { id: "prueba", getManifest: () => manifiesto },
      commands: { getAll: async () => [{ name: "_execute_action", shortcut: "Ctrl+Shift+Y" }] },
    },
  });
  vm.runInContext(leer("presentacion/navegador.js"), contexto);
  vm.runInContext(leer("presentacion/guiaPiP.js"), contexto);
  await new Promise(setImmediate);
  return { lista, titulo, automaticoGeneral, automaticoBrave, enlaceAtajos, pasosAtajos, atajosGenerales, atajosNavegador };
}

test("la guía ofrece los dos atajos, incluido _execute_action sin descripción", async () => {
  const { lista } = await abrirGuia();
  assert.equal(lista.children.length, 2);
  assert.equal(lista.children[0].children[1].textContent, "Ctrl+Shift+Y");
  assert.equal(lista.children[1].children[1].textContent, "Sin asignar");
});

test("la guía selecciona el navegador y muestra las instrucciones experimentales solo en Brave", async () => {
  const casos = [
    { nombre: "Brave", url: "brave://extensions/shortcuts", navegador: { brave: { isBrave: async () => true } } },
    { nombre: "Chrome", url: "chrome://extensions/shortcuts", navegador: { userAgentData: { brands: [{ brand: "Google Chrome" }] } } },
    { nombre: "Edge", url: "edge://extensions/shortcuts", navegador: { userAgent: "Chrome/162.0.0.0 Edg/162.0.0.0" } },
    { nombre: "Firefox", url: "about:addons", protocolo: "moz-extension:" },
  ];
  for (const caso of casos) {
    const guia = await abrirGuia(caso);
    assert.equal(guia.titulo.textContent, `PiP automático en ${caso.nombre}`);
    assert.equal(guia.enlaceAtajos.href, caso.url);
    assert.equal(guia.automaticoBrave.hidden, caso.nombre !== "Brave");
    assert.equal(guia.automaticoGeneral.hidden, caso.nombre === "Brave");
    assert.equal(guia.atajosNavegador.hidden, false);
    if (caso.nombre === "Firefox") assert.match(guia.pasosAtajos.textContent, /engranaje/);
  }
});

test("la guía usa instrucciones genéricas si el navegador oculta su marca", async () => {
  const guia = await abrirGuia({ navegador: { userAgent: "Chrome/162.0.0.0" } });
  assert.equal(guia.titulo.textContent, "PiP automático");
  assert.equal(guia.automaticoBrave.hidden, true);
  assert.equal(guia.automaticoGeneral.hidden, false);
  assert.equal(guia.atajosGenerales.hidden, false);
  assert.equal(guia.atajosNavegador.hidden, true);
});

test("la ayuda de Firefox copia about:addons y muestra la dirección si falla el portapapeles", async () => {
  for (const falla of [false, true]) {
    const boton = elemento();
    const estado = elemento();
    const ajustes = { ...elemento(), hidden: true };
    const copias = [];
    const contexto = vm.createContext({
      detectarNavegador: async () => "firefox",
      navigator: { clipboard: { async writeText(url) {
        if (falla) throw new Error("Portapapeles no disponible");
        copias.push(url);
      } } },
      document: { querySelector: (selector) => ({
        "[data-abrir-ajustes]": boton,
        "[data-estado-ajustes]": estado,
        "[data-ajustes]": ajustes,
      })[selector] },
    });
    await vm.runInContext(leer("presentacion/accesoPiP.js"), contexto);
    assert.equal(ajustes.hidden, false);
    assert.equal(boton.textContent, "Copiar about:addons");
    await boton.eventos.click();
    assert.deepEqual(copias, falla ? [] : ["about:addons"]);
    assert.match(estado.textContent, /about:addons.*ventana del video/);
  }
});

test("la ayuda de Edge abre los ajustes en la ventana del video y da una alternativa si se bloquea", async () => {
  for (const falla of [false, true]) {
    const boton = elemento();
    const estado = elemento();
    const ajustes = elemento();
    const ventanasEnfocadas = [];
    const contexto = vm.createContext({
      detectarNavegador: async () => "edge",
      location: { search: "?ventana=3" },
      URLSearchParams,
      chrome: {
        tabs: { async create({ url, windowId }) {
          assert.equal(url, "edge://extensions/");
          assert.equal(windowId, 3);
          if (falla) throw new Error("Página interna bloqueada");
        } },
        windows: { async update(windowId, { focused }) {
          assert.equal(focused, true);
          ventanasEnfocadas.push(windowId);
        } },
      },
      document: { querySelector: (selector) => ({
        "[data-abrir-ajustes]": boton,
        "[data-estado-ajustes]": estado,
        "[data-ajustes]": ajustes,
      })[selector] },
    });
    await vm.runInContext(leer("presentacion/accesoPiP.js"), contexto);
    await boton.eventos.click();
    assert.deepEqual(ventanasEnfocadas, falla ? [] : [3]);
    assert.match(estado.textContent, falla ? /edge:\/\/extensions\// : /Se abrió/);
  }
});

async function pulsarGuia(escenario, isTrusted) {
  const [host] = escenario.raizDocumento.children;
  const [contenido] = host.sombra.children;
  const [, texto, boton] = contenido.children;
  await boton.eventos.click({ isTrusted });
  return { host, texto, boton };
}

test("el aviso ignora clics sintéticos y abre la guía mediante el mensaje original", async () => {
  const escenario = aviso();
  await pulsarGuia(escenario, false);
  assert.deepEqual(escenario.mensajes, []);
  const { host } = await pulsarGuia(escenario, true);
  assert.deepEqual(escenario.mensajes, ["abrirGuiaPiP"]);
  assert.equal(host.eliminado, true);
});

test("si abrir la guía falla, el aviso permite volver a intentarlo", async () => {
  const escenario = aviso({ respuesta: false });
  const { host, texto, boton } = await pulsarGuia(escenario, true);
  assert.equal(host.eliminado, undefined);
  assert.match(texto.textContent, /No se pudo abrir/);
  assert.equal(boton.disabled, false);
});
