const assert = require("node:assert/strict");
const { readFileSync, existsSync } = require("node:fs");
const { join, dirname, resolve } = require("node:path");
const { test } = require("node:test");
const vm = require("node:vm");
const { simularI18n } = require("./i18nSimulado.js");

const { elemento } = require("./elementoSimulado.js");
const raiz = join(__dirname, "..");
const leer = (ruta) => readFileSync(join(raiz, ruta), "utf8");

function aviso({ hayPiP = true, oculta = false, respuesta = true, idioma = "es" } = {}) {
  const video = elemento();
  const raizDocumento = elemento();
  const mensajes = [];
  const resultado = vm.runInNewContext(leer("presentacion/avisoPiP.js") + "\nmostrarConsejoPiP()", {
    document: {
      pictureInPictureElement: hayPiP ? video : null,
      hidden: oculta,
      createElement: elemento,
      documentElement: raizDocumento,
    },
    CSSStyleSheet: class { replaceSync() {} },
    chrome: { i18n: simularI18n(idioma), runtime: { async sendMessage(mensaje) {
      mensajes.push(mensaje.tipo);
      return respuesta;
    } } },
  });
  return { resultado, video, raizDocumento, mensajes };
}

test("las páginas tienen recursos locales existentes y scripts externos", () => {
  const paginas = ["presentacion/guiaPiP.html", "presentacion/accesoPiP.html", "pruebas/video.html", "docs/index.html", "docs/privacidad.html", "docs/index.en.html", "docs/privacidad.en.html"];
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
    const html = leer(ruta).replace(/ data-i18n="[^"]+"/g, "");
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

async function abrirGuia({ navegador = {}, protocolo = "chrome-extension:", idioma = "es", obtenerAtajos } = {}) {
  const estado = elemento();
  const lista = elemento();
  const titulo = { ...elemento(), textContent: simularI18n(idioma).getMessage("automatico") };
  const automaticoGeneral = elemento();
  const automaticoBrave = { ...elemento(), hidden: true };
  const confirmacionFirefox = { ...elemento(), hidden: true };
  const enlaceAtajos = elemento();
  const pasosAtajos = elemento();
  const atajosGenerales = elemento();
  const atajosNavegador = { ...elemento(), hidden: true };
  const selectores = {
    "#t-automatico": titulo,
    "[data-automatico-general]": automaticoGeneral,
    "[data-firefox]": confirmacionFirefox,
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
    window: elemento(),
    document: {
      ...elemento(),
      documentElement: { lang: "es" },
      querySelector: (selector) => selectores[selector],
      querySelectorAll: (selector) => selector === "[data-automatico-brave]" ? [automaticoBrave] : [],
      createElement: elemento,
    },
    chrome: {
      i18n: simularI18n(idioma),
      runtime: { id: "prueba", getManifest: () => manifiesto },
      commands: { getAll: obtenerAtajos ?? (async () => [{ name: "_execute_action", shortcut: "Ctrl+Shift+Y" }]) },
    },
  });
  vm.runInContext(leer("presentacion/idioma.js"), contexto);
  vm.runInContext(leer("presentacion/navegador.js"), contexto);
  vm.runInContext(leer("presentacion/guiaPiP.js"), contexto);
  await new Promise(setImmediate);
  return { estado, lista, titulo, automaticoGeneral, automaticoBrave, confirmacionFirefox, enlaceAtajos, pasosAtajos, atajosGenerales, atajosNavegador, ventana: contexto.window, documento: contexto.document };
}

test("el manifiesto conserva los atajos anteriores y la guía respeta la tecla de cierre asignada", async () => {
  const { commands } = JSON.parse(leer("manifest.json"));
  assert.equal(commands._execute_action.suggested_key.default, "Ctrl+Shift+Y");
  assert.equal(commands["minimizar-con-pip"].suggested_key.default, "Ctrl+Shift+7");
  assert.equal(commands["cerrar-pip"].suggested_key.default, "Ctrl+Shift+8");
  const guia = await abrirGuia({
    protocolo: "moz-extension:",
    obtenerAtajos: async () => [{ name: "cerrar-pip", shortcut: "Ctrl+Shift+9" }],
  });
  assert.equal(guia.lista.children[2].children[1].textContent, "Ctrl+Shift+9");
});

test("la guía ofrece los tres atajos, incluido _execute_action sin descripción", async () => {
  const { lista, estado } = await abrirGuia();
  assert.equal(lista.children.length, 3);
  assert.equal(lista.children[0].children[1].textContent, "Ctrl+Shift+Y");
  assert.equal(lista.children[1].children[1].textContent, "Sin asignar");
  assert.equal(lista.children[2].children[0].textContent, "Cerrar PiP");
  assert.equal(lista.children[2].children[1].textContent, "Sin asignar");
  assert.equal(estado.hidden, false);
  assert.match(estado.textContent, /Hay atajos sin asignar/);
  assert.match(estado.textContent, /El icono y su menú siguen disponibles/);
});

test("la guía refleja un atajo ocupado en Edge y se actualiza al regresar de los ajustes", async () => {
  const comandos = [
    { name: "_execute_action", shortcut: "" },
    { name: "minimizar-con-pip", shortcut: "Ctrl+Shift+7" },
    { name: "cerrar-pip", shortcut: "Ctrl+Shift+8" },
  ];
  const guia = await abrirGuia({
    navegador: { userAgent: "Chrome/159.0.0.0 Edg/159.0.0.0" },
    obtenerAtajos: async () => comandos,
  });
  assert.equal(guia.lista.children[0].children[1].textContent, "Sin asignar");
  assert.equal(guia.lista.children[1].children[1].textContent, "Ctrl+Shift+7");
  assert.equal(guia.estado.hidden, false);

  comandos[0].shortcut = "Ctrl+Shift+U";
  await guia.ventana.eventos.focus();
  assert.equal(guia.lista.children.length, 3);
  assert.equal(guia.lista.children[0].children[1].textContent, "Ctrl+Shift+U");
  assert.equal(guia.estado.hidden, true);

  comandos[1].shortcut = "";
  guia.documento.eventos.visibilitychange();
  await new Promise(setImmediate);
  assert.equal(guia.lista.children.length, 3);
  assert.equal(guia.lista.children[1].children[1].textContent, "Sin asignar");
  assert.equal(guia.estado.hidden, false);
});

test("la guía elimina los atajos obsoletos si falla la consulta y permite recuperarlos", async () => {
  let falla = false;
  const guia = await abrirGuia({ obtenerAtajos: async () => {
    if (falla) throw new Error("No disponible");
    return [
      { name: "_execute_action", shortcut: "Ctrl+Shift+Y" },
      { name: "minimizar-con-pip", shortcut: "Ctrl+Shift+7" },
      { name: "cerrar-pip", shortcut: "Ctrl+Shift+8" },
    ];
  } });
  assert.equal(guia.estado.hidden, true);
  falla = true;
  await guia.ventana.eventos.focus();
  assert.equal(guia.lista.hidden, true);
  assert.equal(guia.lista.children.length, 0);
  assert.equal(guia.estado.hidden, false);
  assert.match(guia.estado.textContent, /No se han podido leer/);
  falla = false;
  await guia.ventana.eventos.focus();
  assert.equal(guia.lista.children.length, 3);
  assert.equal(guia.estado.hidden, true);
});

test("una consulta antigua de atajos no reemplaza una consulta más reciente", async () => {
  const consultas = [];
  const guia = await abrirGuia({ obtenerAtajos: () => new Promise((resolver) => consultas.push(resolver)) });
  const actualizacion = guia.ventana.eventos.focus();
  consultas[1]([{ name: "_execute_action", shortcut: "Ctrl+Shift+U" }]);
  await actualizacion;
  consultas[0]([{ name: "_execute_action", shortcut: "Ctrl+Shift+Y" }]);
  await new Promise(setImmediate);
  assert.equal(guia.lista.children.length, 3);
  assert.equal(guia.lista.children[0].children[1].textContent, "Ctrl+Shift+U");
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
    assert.equal(guia.confirmacionFirefox.hidden, caso.nombre !== "Firefox");
    assert.equal(guia.atajosNavegador.hidden, false);
    if (caso.nombre === "Firefox") assert.match(guia.pasosAtajos.textContent, /engranaje/);
  }
});

test("la guía usa instrucciones genéricas si el navegador oculta su marca", async () => {
  const guia = await abrirGuia({ navegador: { userAgent: "Chrome/162.0.0.0" } });
  assert.equal(guia.titulo.textContent, "PiP automático");
  assert.equal(guia.automaticoBrave.hidden, true);
  assert.equal(guia.confirmacionFirefox.hidden, true);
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
      document: { documentElement: { lang: "es" }, querySelectorAll: () => [], querySelector: (selector) => ({
        "[data-abrir-ajustes]": boton,
        "[data-estado-ajustes]": estado,
        "[data-ajustes]": ajustes,
      })[selector] },
    });
    vm.runInContext(leer("presentacion/idioma.js"), contexto);
    await vm.runInContext(leer("presentacion/accesoPiP.js"), contexto);
    assert.equal(ajustes.hidden, false);
    assert.equal(boton.textContent, "Copiar about:addons");
    await boton.eventos.click();
    assert.deepEqual(copias, falla ? [] : ["about:addons"]);
    assert.match(estado.textContent, /about:addons.*ventana del video/);
  }
});

test("la ayuda de Chromium distingue una pestaña bloqueada de una ventana que no recibe el foco", async () => {
  for (const navegador of ["chrome", "edge", "brave"]) {
    for (const falla of ["ninguna", "pestaña", "foco"]) {
      await probarAcceso(navegador, falla);
    }
  }

  async function probarAcceso(navegador, falla) {
    const boton = elemento();
    const estado = elemento();
    const ajustes = elemento();
    const ventanasEnfocadas = [];
    const contexto = vm.createContext({
      detectarNavegador: async () => navegador,
      location: { search: "?ventana=3" },
      URLSearchParams,
      chrome: {
        tabs: { async create({ url, windowId }) {
          assert.equal(url, navegador + "://extensions/");
          assert.equal(windowId, 3);
          if (falla === "pestaña") throw new Error("Página interna bloqueada");
        } },
        windows: { async update(windowId, { focused }) {
          assert.equal(focused, true);
          ventanasEnfocadas.push(windowId);
          if (falla === "foco") throw new Error("Foco no disponible");
        } },
      },
      document: { documentElement: { lang: "es" }, querySelectorAll: () => [], querySelector: (selector) => ({
        "[data-abrir-ajustes]": boton,
        "[data-estado-ajustes]": estado,
        "[data-ajustes]": ajustes,
      })[selector] },
    });
    vm.runInContext(leer("presentacion/idioma.js"), contexto);
    await vm.runInContext(leer("presentacion/accesoPiP.js"), contexto);
    await boton.eventos.click();
    assert.deepEqual(ventanasEnfocadas, falla === "pestaña" ? [] : [3]);
    if (falla === "pestaña") assert.ok(estado.textContent.includes(navegador + "://extensions/"));
    else assert.match(estado.textContent, /Se abrió/);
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

test("la guía adapta el título, el enlace y los atajos al inglés", async () => {
  const guia = await abrirGuia({ idioma: "en", protocolo: "moz-extension:" });
  assert.equal(guia.titulo.textContent, "Automatic PiP in Firefox");
  assert.equal(guia.enlaceAtajos.textContent, "Open extensions in Firefox");
  assert.match(guia.pasosAtajos.textContent, /Manage Extension Shortcuts/);
  assert.equal(guia.lista.children[0].children[0].textContent, "Open or close Picture-in-Picture");
  assert.equal(guia.lista.children[1].children[0].textContent, "Minimize with PiP");
  assert.equal(guia.lista.children[2].children[0].textContent, "Close PiP");
  assert.equal(guia.lista.children[1].children[1].textContent, "Not assigned");
  assert.match(guia.estado.textContent, /Some shortcuts are not assigned/);
});

test("el aviso respeta el idioma incluso dentro de una página de otro idioma", async () => {
  const escenario = aviso({ idioma: "en", respuesta: false });
  const { texto, boton } = await pulsarGuia(escenario, true);
  const [contenido] = escenario.raizDocumento.children[0].sombra.children;
  assert.equal(contenido.lang, "en");
  assert.equal(contenido.children[0].textContent, "Tabinet Man guide");
  assert.equal(boton.textContent, "Open guide");
  assert.equal(texto.textContent, "Could not open the guide. Try again.");
});

test("localiza el texto y los atributos accesibles sin sustituir HTML", () => {
  const titulo = { ...elemento(), dataset: { i18n: "guiaEncabezado" }, textContent: "Guía de Picture-in-Picture" };
  const imagen = { ...elemento(), attrs: { "data-i18n-alt": "manualIlustracion", alt: "Ilustración" },
    getAttribute(nombre) { return this.attrs[nombre]; } };
  const indice = { ...elemento(), attrs: { "data-i18n-aria-label": "guiaIndice", "aria-label": "Contenido de la guía" },
    getAttribute(nombre) { return this.attrs[nombre]; } };
  const document = {
    documentElement: { lang: "es" },
    querySelectorAll: (selector) => ({
      "[data-i18n]": [titulo],
      "[data-i18n-alt]": [imagen],
      "[data-i18n-aria-label]": [indice],
    })[selector],
  };
  vm.runInNewContext(leer("presentacion/idioma.js"), { document, chrome: { i18n: simularI18n("en") } });
  assert.equal(document.documentElement.lang, "en");
  assert.equal(titulo.textContent, "Picture-in-Picture guide");
  assert.equal(imagen.alt, "A Tabinet Man floating window over another application");
  assert.equal(indice["aria-label"], "Guide contents");
});

test("los catálogos incluyen las mismas claves y todos los mensajes utilizados", () => {
  const es = JSON.parse(leer("_locales/es/messages.json"));
  const en = JSON.parse(leer("_locales/en/messages.json"));
  const manifiesto = JSON.parse(leer("manifest.json"));
  assert.equal(manifiesto.default_locale, "en");
  assert.equal(manifiesto.version, "1.0.1");
  assert.equal(manifiesto.name, "__MSG_nombreExtension__");
  assert.equal(manifiesto.short_name, "Tabinet Man");
  assert.equal(es.nombreExtension.message, "Tabinet Man: imagen en imagen (PiP)");
  assert.equal(en.nombreExtension.message, "Tabinet Man: Picture-in-Picture (PiP)");
  assert.equal(manifiesto.minimum_chrome_version, "123");
  assert.deepEqual(manifiesto.permissions, ["activeTab", "scripting", "storage", "contextMenus"]);
  assert.equal(manifiesto.host_permissions, undefined);
  assert.equal(manifiesto.optional_host_permissions, undefined);
  assert.equal(manifiesto.content_scripts, undefined);
  assert.deepEqual(manifiesto.browser_specific_settings.gecko.data_collection_permissions.required, ["none"]);
  assert.equal(manifiesto.browser_specific_settings.gecko.strict_min_version, "153.0");
  assert.deepEqual(Object.keys(es).sort(), Object.keys(en).sort());
  for (const idioma of ["es", "en", "it", "fr", "pt_BR", "de", "ru"]) {
    const catalogo = JSON.parse(leer(`_locales/${idioma}/messages.json`));
    assert.deepEqual(Object.keys(catalogo).sort(), Object.keys(es).sort(), idioma);
    assert.ok(catalogo.descripcion.message.length <= 132, idioma);
    for (const k of Object.keys(es)) {
      assert.ok(catalogo[k].message.trim(), `${idioma}: ${k}`);
      assert.deepEqual(catalogo[k].placeholders, es[k].placeholders, `${idioma}: ${k}`);
      assert.deepEqual(catalogo[k].message.match(/\$[A-Z_]+\$/g), es[k].message.match(/\$[A-Z_]+\$/g), `${idioma}: ${k}`);
    }
  }
  for (const archivo of ["manifest.json", "presentacion/guiaPiP.html", "presentacion/accesoPiP.html",
    "presentacion/accion.js", "presentacion/avisoPiP.js", "presentacion/guiaPiP.js", "presentacion/accesoPiP.js"]) {
    const texto = leer(archivo);
    for (const [, clave] of texto.matchAll(/(?:__MSG_|data-i18n(?:-alt|-aria-label)?="|(?:getMessage|mensaje)\(")([a-zA-Z0-9]+)(?=__|")/g)) {
      assert.ok(es[clave] && en[clave], archivo + ": " + clave);
    }
  }
  assert.equal(simularI18n("en").getMessage("direccionCopiada", "about:addons"), "Address copied: about:addons");
});

test("las variantes regionales usan el catálogo correcto y los demás idiomas usan inglés", () => {
  const casos = {
    es: ["es", "es-PE", "es-419", "es-ES", "es-MX", "es_419", "ES-pe"],
    en: ["en", "en-US", "en-GB", "en-AU", "en_US", "ja-JP"],
    it: ["it", "it-IT", "it-CH"],
    fr: ["fr", "fr-FR", "fr-CA"],
    pt_BR: ["pt-BR", "pt_BR", "PT-br"],
    de: ["de", "de-DE", "de-AT"],
    ru: ["ru", "ru-RU"],
  };
  for (const [esperado, variantes] of Object.entries(casos)) {
    const catalogo = JSON.parse(leer(`_locales/${esperado}/messages.json`));
    for (const variante of variantes) {
      const { getMessage } = simularI18n(variante);
      assert.equal(getMessage("idioma"), esperado.replace("_", "-"), variante);
      for (const [clave, entrada] of Object.entries(catalogo)) {
        const texto = getMessage(clave, "https://example.org");
        assert.ok(texto.trim().length > 0, `${variante}: ${clave}`);
        assert.equal(texto, entrada.message.replace(/\$[A-Z_]+\$/g, "https://example.org"), `${variante}: ${clave}`);
      }
    }
  }
});

test("la guía explica el acceso temporal antes de los ajustes y limita cada ayuda a su navegador", () => {
  const guia = leer("presentacion/guiaPiP.html");
  assert.match(guia, /data-firefox hidden data-i18n="manualFirefox"/);
  assert.match(guia, /data-automatico-brave hidden><span data-i18n="autoPermisoBrave"/);
  assert.ok(guia.indexOf('data-i18n="manualCompatibilidad"') < guia.indexOf('id="automatico"'));
  assert.ok(guia.indexOf('data-i18n="autoTodas"') < guia.indexOf("brave://flags"));
  for (const idioma of ["es", "en"]) {
    const { getMessage } = simularI18n(idioma);
    assert.match(getMessage("manualCompatibilidad"), /acceso temporal|temporary access/);
    assert.match(getMessage("manualFirefox"), /Enter.*Esc/);
    assert.match(getMessage("autoFrecuente"), /ese sitio|that site/);
    assert.match(getMessage("accesoPermiso"), /solo a este sitio|this site only/);
    assert.ok(getMessage("descripcion").length <= 132);
  }
});

test("el texto local en español coincide con el de la extensión en la guía y la ayuda", () => {
  const { getMessage } = simularI18n("es");
  for (const pagina of ["presentacion/guiaPiP.html", "presentacion/accesoPiP.html"]) {
    const html = leer(pagina);
    for (const [, clave, texto] of html.matchAll(/data-i18n="(\w+)">([^<]*)<\//g)) {
      assert.equal(texto.trim(), getMessage(clave).trim(), clave);
    }
  }
});

const idiomasPublicados = [
  { catalogo: "es", idioma: "es", portada: "index.html", politica: "privacidad.html", readme: "README.md", privacidad: "PRIVACIDAD.md" },
  { catalogo: "en", idioma: "en", portada: "index.en.html", politica: "privacidad.en.html", readme: "README.en.md", privacidad: "PRIVACIDAD.en.md" },
  ...["it", "fr", "pt-BR", "de", "ru"].map(idioma => {
    const sufijo = idioma.toLowerCase();
    return { catalogo: idioma === "pt-BR" ? "pt_BR" : idioma, idioma,
      portada: "index." + sufijo + ".html", politica: "privacidad." + sufijo + ".html",
      readme: "README." + sufijo + ".md", privacidad: "PRIVACIDAD." + sufijo + ".md" };
  }),
];
const urlBase = "https://mariosantacruz.github.io/tabinet-man-extension/";
const rutaPagina = (archivo) => archivo === "index.html" ? "" : archivo;

test("los siete README y portadas documentan los atajos y el permiso por sitio", () => {
  const comandos = Object.values(JSON.parse(leer("manifest.json")).commands);
  for (const { idioma, readme, portada } of idiomasPublicados) {
    const { getMessage } = simularI18n(idioma);
    for (const pagina of [readme, "docs/" + portada]) {
      const texto = leer(pagina).replaceAll("Mayús", "Shift").replaceAll(" + ", "+");
      for (const comando of comandos) assert.ok(texto.includes(comando.suggested_key.default), pagina);
      for (const clave of ["autoTodas", "autoUnaVez", "cerrarPiP", "minimizarPiP"]) assert.ok(texto.includes(getMessage(clave)), pagina + ": " + clave);
      assert.match(texto, /Firefox [^\n]+Enter/);
    }
  }
  assert.match(leer("README.md"), /acceso temporal/);
  assert.match(leer("README.en.md"), /temporary access/);
});

test("las siete portadas enlazan a las mismas tiendas y a la política y los idiomas correspondientes", () => {
  const tiendaChrome = "https://chromewebstore.google.com/detail/tabinet-man/alofaibekbpehfmdopbgbfngjblnpddl";
  const tiendaFirefox = "https://addons.mozilla.org/addon/tabinet-man/";
  for (const actual of idiomasPublicados) {
    const html = leer("docs/" + actual.portada);
    const privacidad = leer("docs/" + actual.politica);
    assert.ok(html.includes('<html lang="' + actual.idioma + '">'));
    assert.ok(html.includes('href="' + actual.politica + '"'));
    assert.ok(privacidad.includes('href="' + (rutaPagina(actual.portada) || "./") + '"'));
    for (const otra of idiomasPublicados.filter(x => x.idioma !== actual.idioma)) {
      assert.ok(html.includes('href="' + (rutaPagina(otra.portada) || "./") + '" hreflang="' + otra.idioma + '"'), actual.portada);
      assert.ok(privacidad.includes('href="' + otra.politica + '" hreflang="' + otra.idioma + '"'), actual.politica);
      assert.ok(leer(actual.readme).includes('](' + otra.readme + ')'), actual.readme);
      assert.ok(leer(actual.privacidad).includes('](' + otra.privacidad + ')'), actual.privacidad);
    }
    assert.equal(html.split('href="' + tiendaChrome + '"').length - 1, 3);
    assert.equal(html.split('href="' + tiendaFirefox + '"').length - 1, 1);
    assert.doesNotMatch(html, /pendiente de revisión|pending review|v0\.8/);
    assert.ok(leer(actual.readme).includes('](' + actual.privacidad + ')'), actual.readme);
  }
});

test("el sitio declara URL canónica y alternancias de idioma completas", () => {
  const paginas = [false, true].flatMap(privacidad => idiomasPublicados.map(l => ({
    idioma: l.idioma, archivo: privacidad ? l.politica : l.portada, privacidad,
  })));
  const titulos = new Set();
  const descripciones = new Set();
  for (const { archivo, idioma, privacidad } of paginas) {
    const ruta = rutaPagina(archivo);
    const html = leer("docs/" + archivo);
    const head = html.match(/<head>([\s\S]*?)<\/head>/)[1];
    assert.ok(html.includes('<html lang="' + idioma + '">'));
    const canonicas = [...head.matchAll(/<link rel="canonical" href="([^"]+)">/g)];
    assert.deepEqual(canonicas.map(m => m[1]), [urlBase + ruta], archivo);
    const alternancias = [...head.matchAll(/<link rel="alternate" hreflang="([^"]+)" href="([^"]+)">/g)];
    assert.deepEqual(alternancias.map(m => [m[1], m[2]]), [
      ...idiomasPublicados.map(l => [l.idioma, urlBase + rutaPagina(privacidad ? l.politica : l.portada)]),
      ["x-default", urlBase + (privacidad ? "privacidad.html" : "")],
    ], archivo);
    const titulo = head.match(/<title>([^<]+)<\/title>/)[1];
    const descripcion = head.match(/<meta name="description" content="([^"]+)">/)[1];
    assert.ok(titulo.includes("Tabinet Man") && titulo !== "Tabinet Man");
    assert.ok(descripcion.length > 50);
    titulos.add(titulo);
    descripciones.add(descripcion);
    assert.ok(head.includes('<meta property="og:title" content="' + titulo + '">'));
    assert.ok(head.includes('<meta property="og:description" content="' + descripcion + '">'));
    assert.ok(head.includes('<meta property="og:url" content="' + urlBase + ruta + '">'));
    const imagen = head.match(/<meta property="og:image" content="([^"]+)">/)[1];
    assert.ok(imagen.startsWith(urlBase));
    const recurso = readFileSync(join(raiz, "docs", imagen.slice(urlBase.length)));
    assert.equal(recurso.readUInt32BE(16), Number(head.match(/property="og:image:width" content="(\d+)"/)[1]));
    assert.equal(recurso.readUInt32BE(20), Number(head.match(/property="og:image:height" content="(\d+)"/)[1]));
    assert.doesNotMatch(head, /\bnoindex\b/i);
  }
  assert.equal(titulos.size, paginas.length);
  assert.equal(descripciones.size, paginas.length);
  const sitemap = leer("docs/sitemap.xml");
  assert.match(sitemap, /xmlns="http:\/\/www\.sitemaps\.org\/schemas\/sitemap\/0\.9"/);
  assert.deepEqual([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]),
    paginas.map(pagina => urlBase + rutaPagina(pagina.archivo)));
});

test("los datos estructurados describen la extensión sin reseñas inventadas ni dependencias externas", () => {
  const tiendaChrome = "https://chromewebstore.google.com/detail/tabinet-man/alofaibekbpehfmdopbgbfngjblnpddl";
  const tiendaFirefox = "https://addons.mozilla.org/addon/tabinet-man/";
  for (const { portada, politica } of idiomasPublicados) {
    const html = leer("docs/" + portada);
    const scripts = [...html.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)];
    assert.equal(scripts.length, 1);
    assert.equal(scripts[0][1], ' type="application/ld+json"');
    const app = JSON.parse(scripts[0][2]);
    assert.equal(app["@context"], "https://schema.org");
    assert.equal(app["@type"], "SoftwareApplication");
    assert.equal(app["@id"], urlBase + "#tabinet-man");
    assert.equal(app.name, "Tabinet Man");
    assert.equal(app.operatingSystem, "Windows");
    assert.equal(app.url, urlBase + rutaPagina(portada));
    assert.deepEqual(app.inLanguage, idiomasPublicados.map(l => l.idioma));
    assert.deepEqual(app.installUrl, [tiendaChrome, tiendaFirefox]);
    assert.equal(app.offers.price, 0);
    assert.equal(app.aggregateRating, undefined);
    assert.equal(app.review, undefined);
    assert.equal(app.softwareVersion, undefined);
    assert.doesNotMatch(leer("docs/" + politica), /<script\b/i);
  }
});

test("cada traducción publicada conserva las referencias técnicas y los recursos locales", () => {
  for (const { portada, politica, readme, privacidad } of idiomasPublicados) {
    for (const archivo of ["docs/" + portada, "docs/" + politica, readme, privacidad]) {
      const contenido = leer(archivo);
      assert.doesNotMatch(contenido, /@@L10N|@@WEB_NAV|@@README_NAV|⟦\d+⟧|\uFFFD/, archivo);
      if (archivo.endsWith(".html")) {
        for (const [, enlace] of contenido.matchAll(/(?:href|src)="([^"]+)"/g)) {
          if (/^(?:https?:|#)/.test(enlace)) continue;
          assert.ok(existsSync(resolve(raiz, dirname(archivo), enlace.split("#")[0])), archivo + ": " + enlace);
        }
      } else {
        for (const [, enlace] of contenido.matchAll(/\]\(([^)]+)\)/g)) {
          if (/^https?:/.test(enlace)) continue;
          assert.ok(existsSync(resolve(raiz, enlace.split("#")[0])), archivo + ": " + enlace);
        }
      }
      if (archivo.includes("privacidad") || archivo.includes("PRIVACIDAD")) {
        for (const permiso of ["activeTab", "scripting", "storage", "contextMenus"]) assert.ok(contenido.includes(permiso), archivo);
      }
    }
  }
});

test("la documentación distingue el modo manual del automático y la versión aprobada de las tiendas", () => {
  const es = JSON.parse(leer("_locales/es/messages.json"));
  const en = JSON.parse(leer("_locales/en/messages.json"));
  assert.match(es.autoGeneral.message, /no activa PiP automáticamente/);
  assert.match(en.autoGeneral.message, /does not automatically open PiP/);
  assert.ok(leer("presentacion/guiaPiP.html").includes(es.autoGeneral.message));
  for (const pagina of ["docs/index.html", "README.md"]) {
    const contenido = leer(pagina);
    assert.match(contenido, /versión aprobada más reciente/);
    assert.match(contenido, /Chromium 123 o posterior/);
    assert.match(contenido, /Firefox 153 o posterior/);
  }
  for (const pagina of ["docs/index.en.html", "README.en.md"]) {
    const contenido = leer(pagina);
    assert.match(contenido, /latest approved version/);
    assert.match(contenido, /Chromium 123 or later/);
    assert.match(contenido, /Firefox 153 or later/);
  }
  assert.match(leer("PRIVACIDAD.md"), /no incorpora analítica ni crea cookies propias/);
});

test("la web conserva los recursos de marca y la fuente compartidos con la extensión", () => {
  const compartidos = [
    "recursos/iconos/TabTab.png",
    "recursos/iconos/icono128.png",
    "recursos/iconos/icono32_3.png",
    "recursos/iconos/icono48_2.png",
    "recursos/iconos/icono48_3.png",
    "recursos/fuentes/departure-mono/DepartureMono-Regular.woff2",
  ];
  for (const recurso of compartidos) {
    assert.deepEqual(readFileSync(join(raiz, recurso)), readFileSync(join(raiz, "docs", recurso)), recurso);
  }
  const licencia = "recursos/fuentes/departure-mono/LICENSE";
  assert.equal(leer(licencia).replace(/\r\n/g, "\n"), leer("docs/" + licencia).replace(/\r\n/g, "\n"));
});


test("la documentación solo enlaza al repositorio público y no carga recursos de terceros", () => {
  const prefijoPublico = "/MarioSantaCruz/tabinet-man-extension";
  for (const { portada, politica, readme, privacidad } of idiomasPublicados) {
    for (const archivo of [readme, privacidad, "docs/" + portada, "docs/" + politica]) {
      const contenido = leer(archivo);
      for (const [enlace] of contenido.matchAll(/https:\/\/github\.com\/MarioSantaCruz\/[^\s"')#]+/g)) {
        const ruta = new URL(enlace).pathname;
        assert.ok(ruta === prefijoPublico || ruta.startsWith(prefijoPublico + "/"), archivo);
      }
      if (archivo.endsWith(".html")) {
        assert.match(contenido, /<meta name="referrer" content="no-referrer">/);
        assert.doesNotMatch(contenido, /<(?:iframe|embed|object)\b|\bsrc=["']https?:/i);
      }
    }
  }
});
