const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { join } = require("node:path");
const { test } = require("node:test");
const vm = require("node:vm");

const { elemento } = require("./elementoSimulado.js");
const raiz = join(__dirname, "..");
const manifiesto = require("../manifest.json");
const { simularI18n } = require("./i18nSimulado.js");
const tituloPredeterminado = simularI18n("es").getMessage("alternarPiP");
const codigoPresentacion = readFileSync(
  join(raiz, manifiesto.background.service_worker ?? manifiesto.background.scripts[0]),
  "utf8",
);

function simularNavegador({
  reproducciones = [],
  rectangulos = [],
  indicesOcultos = [],
  indiceFlotante,
  firefox = false,
  focoAlAbrir = "pagina",
  ultimaVentana = { id: 3, state: "normal" },
  errorAlEnfocar,
  errorAlAbrir,
  errorAlCerrar,
  errorAlInyectar,
  errorAlCrearAyuda,
  errorAlMinimizar,
  errorAlMostrarAviso,
  antesDeAbrir,
  antesDeInyectar,
  navegarDespuesDeCargar = false,
  pestanaTrasApertura,
  pipHabilitado = true,
  almacenamiento = {},
  urlPestana,
  idioma = "es",
} = {}) {
  const operaciones = [];
  const registros = [];
  const avisosIniciales = [];
  const confirmaciones = [];
  const ayudas = [];
  const pestana = { id: 1, windowId: 3, active: true, url: urlPestana };
  let foco = "pagina";
  const i18n = simularI18n(idioma);
  const avisos = { titulo: i18n.getMessage("alternarPiP"), insignia: "" };
  let idDocumentoActual = "documento-prueba";
  const videos = reproducciones.map((estado, indice) => ({
    ...elemento(),
    paused: estado !== "activo",
    ended: estado === "terminado",
    readyState: estado === "sinCargar" ? 0 : estado === "pausado" ? 1 : 4,
    checkVisibility(opciones) {
      assert.equal(opciones.opacityProperty, true);
      assert.equal(opciones.visibilityProperty, true);
      return !indicesOcultos.includes(indice);
    },
    getBoundingClientRect() {
      return rectangulos[indice] ?? { left: 0, top: 0, right: 320, bottom: 180 };
    },
    async requestPictureInPicture() {
      operaciones.push(["abrir", indice]);
      if (errorAlAbrir) throw errorAlAbrir;
      await antesDeAbrir?.();
      documento.pictureInPictureElement = this;
      if (focoAlAbrir === "primerFotograma") {
        setTimeout(() => { foco = "flotante"; }, 0);
      } else {
        foco = focoAlAbrir;
      }
    },
  }));
  const documento = {
    ...elemento(),
    createElement: (tipo) => ({ ...elemento(), localName: tipo }),
    hasFocus: () => foco === "pagina",
    documentElement: {
      append(aviso) {
        if (documento.pictureInPictureElement) {
          avisosIniciales.push(idDocumentoActual);
        } else {
          const [contenido] = aviso.sombra.children;
          const [, texto, boton, cerrar] = contenido.children;
          boton.focus = (opciones) => {
            documento.activeElement = aviso;
            aviso.sombra.activeElement = boton;
            boton.sinDesplazamiento = opciones.preventScroll;
          };
          aviso.remove = () => {
            aviso.eliminado = true;
            if (documento.activeElement === aviso) documento.activeElement = null;
          };
          confirmaciones.push({ aviso, texto, boton, cerrar });
        }
      },
    },
    pictureInPictureEnabled: pipHabilitado,
    pictureInPictureElement: videos[indiceFlotante] ?? null,
    querySelectorAll(selector) {
      assert.equal(selector, "video");
      return videos;
    },
    async exitPictureInPicture() {
      operaciones.push(["cerrar"]);
      if (errorAlCerrar) throw errorAlCerrar;
      documento.pictureInPictureElement = null;
    },
  };
  const contextoPagina = vm.createContext({
    chrome: { i18n },
    document: documento,
    window: { ...elemento(), innerWidth: 800, innerHeight: 600 },
    CSSStyleSheet: class { replaceSync() {} },
    AbortController, setTimeout, clearTimeout,
    HTMLMediaElement: { HAVE_METADATA: 1 },
  });
  let alPulsar;
  let alInstalar;
  let alIniciar;
  let alEjecutarComando;
  let alPulsarMenu;
  const opcionesMenu = [];
  const chrome = {
    i18n,
    runtime: {
      getManifest: () => manifiesto,
      getURL: (ruta) => `${firefox ? "moz" : "chrome"}-extension://prueba/${ruta}`,
      onInstalled: {
        addListener(funcion) {
          alInstalar = funcion;
        },
      },
      onStartup: { addListener(funcion) { alIniciar = funcion; } },
      onMessage: { addListener() {} },
    },
    storage: {
      local: {
        async get(clave) {
          return { [clave]: almacenamiento[clave] };
        },
        async set(valores) {
          Object.assign(almacenamiento, valores);
        },
      },
    },
    action: {
      onClicked: {
        addListener(funcion) {
          alPulsar = funcion;
        },
      },
      async setTitle({ tabId, title }) {
        assert.equal(tabId, 1);
        avisos.titulo = title;
      },
      async setBadgeText({ tabId, text }) {
        assert.equal(tabId, 1);
        avisos.insignia = text;
      },
    },
    commands: {
      onCommand: {
        addListener(funcion) {
          alEjecutarComando = funcion;
        },
      },
    },
    contextMenus: {
      async removeAll() {
        opcionesMenu.length = 0;
      },
      create(opcion) {
        opcionesMenu.push(opcion);
      },
      onClicked: {
        addListener(funcion) {
          alPulsarMenu = funcion;
        },
      },
    },
    tabs: {
      async create(opciones) {
        ayudas.push(["pestaña", opciones]);
      },
      async get(idPestana) {
        assert.equal(idPestana, pestana.id);
        return pestanaTrasApertura ?? pestana;
      },
    },
    windows: {
      async getLastFocused() {
        return { focused: documento.hasFocus(), ...ultimaVentana };
      },
      async create(opciones) {
        if (errorAlCrearAyuda) throw errorAlCrearAyuda;
        ayudas.push(["ventana", opciones]);
      },
      async update(idVentana, opciones) {
        if (opciones.focused) {
          operaciones.push(["enfocar", idVentana]);
          if (errorAlEnfocar) throw errorAlEnfocar;
          foco = "pagina";
          return;
        }
        assert.equal(opciones.state, "minimized");
        operaciones.push(["minimizar", idVentana]);
        if (errorAlMinimizar) throw errorAlMinimizar;
      },
    },
    scripting: {
      async executeScript({ target, files, func, args }) {
        assert.equal(target.tabId, 1);
        if (errorAlInyectar) throw errorAlInyectar;
        if (target.documentIds && !target.documentIds.includes(idDocumentoActual)) {
          throw new Error("El documento cambió después de cargar los scripts");
        }
        if (files?.includes("presentacion/avisoPiP.js")) {
          assert.deepEqual(Array.from(target.documentIds), [idDocumentoActual]);
          if (errorAlMostrarAviso) throw errorAlMostrarAviso;
        }
        if (files) {
          await antesDeInyectar?.(files);
          for (const ruta of Array.from(files).reverse()) {
            const codigo = readFileSync(join(raiz, ruta), "utf8");
            vm.runInContext(codigo, contextoPagina, { filename: ruta });
          }
          const documentId = idDocumentoActual;
          if (navegarDespuesDeCargar) {
            idDocumentoActual = "documento-nuevo";
          }
          return [{ documentId }];
        }

        const llamada = `(${func.toString()})(...${JSON.stringify(args ?? [])})`;
        const resultado = vm.runInContext(llamada, contextoPagina);
        return [{ result: await resultado }];
      },
    },
  };

  vm.runInNewContext(codigoPresentacion, {
    chrome,
    console: { warn(...datos) { registros.push(datos); }, info(...datos) { registros.push(datos); } },
  });

  return {
    avisos,
    avisosIniciales,
    confirmaciones,
    ayudas,
    documento,
    operaciones,
    registros,
    opcionesMenu,
    videos,
    instalar: () => alInstalar(),
    iniciar: () => alIniciar(),
    pulsar: (...datosClic) => alPulsar(pestana, ...datosClic),
    // Simular los atajos de Firefox solo cuando la página tiene el foco
    usarAtajo(nombre = "_execute_action") {
      if (!documento.hasFocus()) return;
      return nombre === "_execute_action" ? alPulsar(pestana) : alEjecutarComando(nombre, pestana);
    },
    pulsarMenu: (menuItemId) => alPulsarMenu({ menuItemId }, pestana),
    minimizar: () => alEjecutarComando("minimizar-con-pip", pestana),
    cerrar: () => alEjecutarComando("cerrar-pip", pestana),
  };
}

test("abre el único video activo y permite cerrar y volver a abrir PiP", async () => {
  const escenario = simularNavegador({ reproducciones: ["pausado", "activo"] });

  await escenario.pulsar();
  assert.equal(escenario.documento.pictureInPictureElement, escenario.videos[1]);
  await escenario.pulsar();
  assert.equal(escenario.documento.pictureInPictureElement, null);
  await escenario.pulsar();

  assert.deepEqual(escenario.operaciones, [["abrir", 1], ["cerrar"], ["abrir", 1]]);
  assert.deepEqual(escenario.avisos, { titulo: tituloPredeterminado, insignia: "" });
});

test("el clic normal de Firefox abre y cierra PiP sin minimizar", async () => {
  const escenario = simularNavegador({ reproducciones: ["activo"] });
  const datosClic = { button: 0, modifiers: [] };

  await escenario.pulsar(datosClic);
  assert.equal(escenario.documento.pictureInPictureElement, escenario.videos[0]);
  assert.deepEqual(escenario.operaciones, [["abrir", 0]]);

  await escenario.pulsar(datosClic);
  assert.equal(escenario.documento.pictureInPictureElement, null);
  assert.deepEqual(escenario.operaciones, [["abrir", 0], ["cerrar"]]);
});

test("Firefox vuelve a recibir el atajo aunque el flotante tome el foco al abrirse", async () => {
  for (const focoAlAbrir of ["flotante", "primerFotograma"]) {
    const caso = simularNavegador({ firefox: true, reproducciones: ["activo"], focoAlAbrir });
    await caso.usarAtajo();
    await new Promise((resolver) => setTimeout(resolver, 0));
    assert.equal(caso.documento.hasFocus(), true);
    await caso.usarAtajo();
    assert.equal(caso.documento.pictureInPictureElement, null);
    await caso.usarAtajo();
    await caso.usarAtajo("cerrar-pip");
    assert.deepEqual(caso.operaciones, [
      ["abrir", 0], ["enfocar", 3], ["cerrar"],
      ["abrir", 0], ["enfocar", 3], ["cerrar"],
    ]);
  }
});

test("Firefox devuelve el foco también después del botón Abrir PiP", async () => {
  let faltaClic = true;
  const caso = simularNavegador({
    firefox: true, reproducciones: ["pausado"], focoAlAbrir: "flotante",
    antesDeAbrir() {
      if (faltaClic) throw new DOMException("User activation required", "NotAllowedError");
    },
  });
  const apertura = caso.usarAtajo();
  await new Promise(setImmediate);
  faltaClic = false;
  caso.confirmaciones[0].boton.eventos.click({ isTrusted: true });
  await apertura;
  await caso.usarAtajo("cerrar-pip");
  assert.deepEqual(caso.operaciones, [["abrir", 0], ["abrir", 0], ["enfocar", 3], ["cerrar"]]);
  assert.equal(caso.videos[0].paused, true);
});

test("evita recuperar el foco en Chromium, al minimizar o al cambiar de pestaña o ventana", async () => {
  for (const opciones of [
    { firefox: false },
    { focoAlAbrir: "pagina" },
    { ultimaVentana: { id: 5, state: "normal" } },
    { ultimaVentana: { id: 3, state: "minimized" } },
    { pestanaTrasApertura: { active: false, windowId: 3 } },
    { pestanaTrasApertura: { active: true, windowId: 4 } },
  ]) {
    const caso = simularNavegador({
      firefox: true, reproducciones: ["activo"], focoAlAbrir: "flotante", ...opciones,
    });
    await caso.usarAtajo();
    assert.deepEqual(caso.operaciones, [["abrir", 0]]);
  }
  const caso = simularNavegador({ firefox: true, reproducciones: ["activo"], focoAlAbrir: "flotante" });
  await caso.minimizar();
  assert.deepEqual(caso.operaciones, [["abrir", 0], ["minimizar", 3]]);
});

test("Firefox no recupera el foco si se oculta la página o se cierra PiP durante la apertura", async () => {
  for (const cambio of [{ hidden: true }, { pictureInPictureElement: null }]) {
    const caso = simularNavegador({
      firefox: true, reproducciones: ["activo"], focoAlAbrir: "primerFotograma",
    });
    const apertura = caso.usarAtajo();
    await new Promise(setImmediate);
    Object.assign(caso.documento, cambio);
    await apertura;
    assert.deepEqual(caso.operaciones, [["abrir", 0]]);
  }
});

test("si Firefox rechaza el enfoque se conserva PiP y el icono permite cerrarlo", async () => {
  const caso = simularNavegador({
    firefox: true, reproducciones: ["activo"], focoAlAbrir: "flotante",
    errorAlEnfocar: new Error("No se pudo enfocar"),
  });
  await caso.usarAtajo();
  assert.equal(caso.documento.pictureInPictureElement, caso.videos[0]);
  assert.equal(caso.avisos.insignia, "");
  await caso.pulsar();
  assert.deepEqual(caso.operaciones, [["abrir", 0], ["enfocar", 3], ["cerrar"]]);
});

test("la confirmación compacta enfoca el botón nativo y Escape devuelve el foco sin desplazar la página", async () => {
  const caso = simularNavegador({
    firefox: true, reproducciones: ["activo"],
    errorAlAbrir: new DOMException("User activation required", "NotAllowedError"),
  });
  const video = {
    matches: () => false, isConnected: true,
    focus(opciones) {
      caso.documento.activeElement = this;
      assert.equal(opciones.preventScroll, true);
    },
  };
  caso.documento.activeElement = video;
  const apertura = caso.pulsar();
  await new Promise(setImmediate);
  const [{ aviso, texto, boton }] = caso.confirmaciones;
  assert.equal(aviso.sombra.children[0].className, "confirmacion");
  assert.equal(texto.textContent, "Firefox necesita tu confirmación.");
  assert.equal(boton["aria-describedby"], texto.id);
  assert.equal(boton.localName, "button");
  assert.equal(boton.type, "button");
  assert.equal(boton.children[0].textContent, "Enter");
  assert.equal(boton.sinDesplazamiento, true);
  assert.equal(aviso.sombra.activeElement, boton);
  let detenido = false;
  boton.eventos.keydown({ key: "Enter", stopPropagation() { detenido = true; } });
  assert.equal(detenido, true);
  caso.documento.eventos.keydown({ key: "Escape" });
  await apertura;
  assert.equal(caso.documento.activeElement, video);
  assert.equal(aviso.eliminado, true);
  assert.deepEqual(caso.operaciones, [["abrir", 0]]);
});

test("el aviso respeta los campos de edición y no captura Enter en el resto de la página", async () => {
  for (const campo of [{ matches: (selector) => selector.includes("input") }, { isContentEditable: true }]) {
    const caso = simularNavegador({
      firefox: true, reproducciones: ["activo"],
      errorAlAbrir: new DOMException("User activation required", "NotAllowedError"),
    });
    caso.documento.activeElement = campo;
    const apertura = caso.pulsar();
    await new Promise(setImmediate);
    const [{ aviso, cerrar }] = caso.confirmaciones;
    assert.equal(caso.documento.activeElement, campo);
    caso.documento.eventos.keydown({ key: "Enter" });
    assert.equal(aviso.eliminado, undefined);
    cerrar.eventos.click();
    await apertura;
    assert.equal(caso.documento.activeElement, campo);
    assert.deepEqual(caso.operaciones, [["abrir", 0]]);
  }
});

test("Firefox permite reabrir al tercer clic tras confirmar en la página", async () => {
  let activo = true;
  const escenario = simularNavegador({
    firefox: true,
    reproducciones: ["activo"],
    antesDeAbrir() {
      if (!activo) throw new DOMException("Picture-in-Picture requires user activation", "NotAllowedError");
      activo = false;
    },
  });

  await escenario.pulsar();
  await escenario.pulsar();
  const reapertura = escenario.pulsar();
  await new Promise(setImmediate);
  assert.equal(escenario.documento.pictureInPictureElement, null);
  assert.equal(escenario.confirmaciones.length, 1);
  const { aviso, boton } = escenario.confirmaciones[0];
  assert.equal(boton.textContent, "Abrir PiP");
  boton.eventos.click({ isTrusted: false });
  assert.equal(escenario.operaciones.length, 3);
  activo = true;
  boton.eventos.click({ isTrusted: true });
  assert.equal(aviso.eliminado, true);
  await reapertura;
  assert.equal(escenario.documento.pictureInPictureElement, escenario.videos[0]);
  assert.deepEqual(escenario.operaciones, [["abrir", 0], ["cerrar"], ["abrir", 0], ["abrir", 0]]);
  assert.deepEqual(escenario.avisos, { titulo: tituloPredeterminado, insignia: "" });
  assert.equal(escenario.avisosIniciales.length, 1);
  await escenario.cerrar();
  assert.equal(escenario.documento.pictureInPictureElement, null);
  assert.deepEqual(escenario.operaciones.at(-1), ["cerrar"]);
});

test("el atajo del icono puede cerrar PiP mientras Firefox prepara el consejo inicial", async () => {
  let liberarConsejo;
  const espera = new Promise((resolver) => { liberarConsejo = resolver; });
  const escenario = simularNavegador({
    firefox: true,
    reproducciones: ["activo"],
    antesDeInyectar(archivos) {
      if (archivos.includes("presentacion/avisoPiP.js")) return espera;
    },
  });

  const apertura = escenario.pulsar();
  await new Promise(setImmediate);
  try {
    assert.equal(escenario.documento.pictureInPictureElement, escenario.videos[0]);
    await escenario.pulsar();
    assert.equal(escenario.documento.pictureInPictureElement, null);
  } finally {
    liberarConsejo();
    await apertura;
  }
  assert.deepEqual(escenario.operaciones, [["abrir", 0], ["cerrar"]]);
  assert.deepEqual(escenario.avisosIniciales, []);
});

test("Cerrar PiP sale del flotante sin alterar la reproducción ni volver a abrirlo", async () => {
  for (const firefox of [true, false]) {
    for (const estado of ["activo", "pausado"]) {
      const escenario = simularNavegador({ firefox, reproducciones: [estado], indiceFlotante: 0 });
      await escenario.cerrar();
      await escenario.cerrar();
      assert.equal(escenario.documento.pictureInPictureElement, null);
      assert.equal(escenario.videos[0].paused, estado === "pausado");
      assert.deepEqual(escenario.operaciones, [["cerrar"]]);
      assert.deepEqual(escenario.avisos, { titulo: tituloPredeterminado, insignia: "" });
    }
  }
});

test("Cerrar PiP sin flotante no abre videos, no minimiza ni pide confirmación", async () => {
  for (const reproducciones of [[], ["activo"], ["activo", "activo"]]) {
    const escenario = simularNavegador({ firefox: true, reproducciones });
    await escenario.cerrar();
    assert.deepEqual(escenario.operaciones, []);
    assert.deepEqual(escenario.confirmaciones, []);
    assert.deepEqual(escenario.avisos, { titulo: tituloPredeterminado, insignia: "" });
  }
});

test("Cerrar PiP sin acceso avisa en el icono sin abrir una ventana de ayuda", async () => {
  const escenario = simularNavegador({
    firefox: true, errorAlInyectar: new Error("Missing host permission for the tab"),
  });
  await escenario.cerrar();
  assert.deepEqual(escenario.operaciones, []);
  assert.deepEqual(escenario.ayudas, []);
  assert.equal(escenario.avisos.insignia, "i");
});

test("el atajo para cerrar conserva un error de cierre real sin pedir un clic de apertura", async () => {
  const escenario = simularNavegador({
    firefox: true, reproducciones: ["activo"], indiceFlotante: 0,
    errorAlCerrar: new DOMException("No se pudo salir", "NotAllowedError"),
  });
  await escenario.cerrar();
  assert.deepEqual(escenario.operaciones, [["cerrar"]]);
  assert.equal(escenario.avisos.insignia, "!");
  assert.equal(escenario.documento.pictureInPictureElement, escenario.videos[0]);
  assert.deepEqual(escenario.confirmaciones, []);
});

test("Firefox solo minimiza al confirmar la apertura y conserva la pausa", async () => {
  let primerIntento = true;
  const escenario = simularNavegador({
    firefox: true, idioma: "en", reproducciones: ["pausado"],
    antesDeAbrir() {
      if (primerIntento) throw new DOMException("User activation required", "NotAllowedError");
    },
  });

  const solicitud = escenario.minimizar();
  await new Promise(setImmediate);
  const [{ boton, texto }] = escenario.confirmaciones;
  assert.equal(boton.textContent, "Minimize with PiP");
  assert.equal(texto.textContent, "Firefox needs your confirmation.");
  assert.equal(boton.sinDesplazamiento, true);
  assert.deepEqual(escenario.operaciones, [["abrir", 0]]);
  primerIntento = false;
  boton.eventos.click({ isTrusted: true });
  await solicitud;

  assert.deepEqual(escenario.operaciones, [["abrir", 0], ["abrir", 0], ["minimizar", 3]]);
  assert.equal(escenario.documento.pictureInPictureElement.paused, true);
  assert.deepEqual(escenario.avisosIniciales, []);
});

test("cancelar el aviso de Firefox no minimiza ni bloquea el siguiente clic", async () => {
  const escenario = simularNavegador({
    firefox: true, reproducciones: ["activo"],
    errorAlAbrir: new DOMException("User activation required", "NotAllowedError"),
  });

  const solicitud = escenario.pulsarMenu("minimizar-con-pip");
  await new Promise(setImmediate);
  const [{ aviso, cerrar }] = escenario.confirmaciones;
  cerrar.eventos.click();
  await solicitud;
  assert.equal(aviso.eliminado, true);
  assert.deepEqual(escenario.operaciones, [["abrir", 0]]);
  assert.equal(escenario.avisos.insignia, "");

  const siguiente = escenario.pulsar();
  await new Promise(setImmediate);
  assert.equal(escenario.confirmaciones.length, 2);
  escenario.documento.eventos.visibilitychange();
  await siguiente;
  assert.equal(escenario.confirmaciones[1].aviso.eliminado, true);
  assert.deepEqual(escenario.operaciones, [["abrir", 0], ["abrir", 0]]);
});

test("un clic fuera del aviso deja libre el icono para reabrir en Firefox", async () => {
  let faltaClic = true;
  const escenario = simularNavegador({
    firefox: true, reproducciones: ["activo"],
    antesDeAbrir() {
      if (faltaClic) throw new DOMException("User activation required", "NotAllowedError");
    },
  });

  const solicitud = escenario.pulsar();
  await new Promise(setImmediate);
  const [{ aviso }] = escenario.confirmaciones;
  escenario.documento.eventos.pointerdown({ isTrusted: true, target: aviso });
  assert.equal(aviso.eliminado, undefined);
  escenario.documento.eventos.pointerdown({ isTrusted: true, target: escenario.documento });
  await solicitud;
  assert.equal(aviso.eliminado, true);
  assert.equal(escenario.documento.eventos.pointerdown, undefined);
  faltaClic = false;
  await escenario.pulsar();
  assert.equal(escenario.documento.pictureInPictureElement, escenario.videos[0]);
  assert.equal(escenario.confirmaciones.length, 1);
});

test("si Firefox vuelve a rechazar el clic, conserva el error sin repetir el aviso", async () => {
  const escenario = simularNavegador({
    firefox: true, reproducciones: ["activo"],
    errorAlAbrir: new DOMException("User activation required", "NotAllowedError"),
  });

  const solicitud = escenario.minimizar();
  await new Promise(setImmediate);
  escenario.confirmaciones[0].boton.eventos.click({ isTrusted: true });
  await solicitud;
  assert.equal(escenario.confirmaciones.length, 1);
  assert.equal(escenario.avisos.insignia, "!");
  assert.deepEqual(escenario.operaciones, [["abrir", 0], ["abrir", 0]]);
});

test("el aviso de activación no interviene en Chromium, errores de cierre ni bloqueos del sitio", async () => {
  const denegado = new DOMException("Not allowed", "NotAllowedError");
  for (const opciones of [
    { errorAlAbrir: denegado },
    { firefox: true, errorAlCerrar: denegado, indiceFlotante: 0 },
    { firefox: true, errorAlAbrir: new DOMException("Site policy", "SecurityError") },
  ]) {
    const escenario = simularNavegador({ reproducciones: ["activo"], ...opciones });
    await escenario.pulsar();
    assert.equal(escenario.avisos.insignia, "!");
    assert.equal(escenario.confirmaciones.length, 0);
  }
});

test("abre la ayuda de acceso si Firefox o Chromium rechazan el permiso del sitio", async () => {
  const mensajes = [
    "Missing host permission for the tab or frames",
    "Cannot access contents of the page. Extension manifest must request permission to access the respective host.",
  ];
  for (const mensaje of mensajes) {
    const escenario = simularNavegador({ errorAlInyectar: new Error(mensaje) });
    await escenario.pulsar();

    assert.deepEqual(escenario.operaciones, []);
    assert.equal(escenario.avisos.insignia, "i");
    assert.equal(escenario.ayudas.length, 1);
    const [[tipo, opciones]] = escenario.ayudas;
    assert.equal(tipo, "ventana");
    assert.equal(opciones.type, "popup");
    assert.equal(opciones.url, "chrome-extension://prueba/presentacion/accesoPiP.html?ventana=3");
  }
});

test("muestra la ayuda en la ventana original si falla la ventana emergente", async () => {
  const escenario = simularNavegador({
    errorAlInyectar: new Error("Missing host permission for the tab"),
    errorAlCrearAyuda: new Error("No se pudo abrir la ventana"),
  });
  await escenario.minimizar();

  assert.deepEqual(escenario.operaciones, []);
  assert.equal(escenario.ayudas.length, 1);
  const [[tipo, opciones]] = escenario.ayudas;
  assert.equal(tipo, "pestaña");
  assert.equal(opciones.windowId, 3);
  assert.match(opciones.url, /\/accesoPiP\.html\?ventana=3$/);
});

test("no ofrece acceso al sitio para una página interna del navegador", async () => {
  const escenario = simularNavegador({
    errorAlInyectar: new Error("Missing host permission for the tab"),
    urlPestana: "about:addons",
  });
  await escenario.pulsar();

  assert.equal(escenario.avisos.insignia, "!");
  assert.deepEqual(escenario.ayudas, []);
});

test("abre un video pausado con metadatos y conserva la pausa", async () => {
  const escenario = simularNavegador({ reproducciones: ["pausado"] });

  await escenario.pulsar();

  assert.equal(escenario.documento.pictureInPictureElement, escenario.videos[0]);
  assert.equal(escenario.videos[0].paused, true);
  assert.deepEqual(escenario.avisos, { titulo: tituloPredeterminado, insignia: "" });
  assert.deepEqual(escenario.operaciones, [["abrir", 0]]);
});

test("cierra el PiP de la pestaña incluso si el video flotante está en pausa", async () => {
  const escenario = simularNavegador({
    reproducciones: ["pausado", "activo", "activo"],
    indiceFlotante: 0,
  });

  await escenario.pulsar();

  assert.deepEqual(escenario.operaciones, [["cerrar"]]);
  assert.equal(escenario.documento.pictureInPictureElement, null);
});

test("elige el video con el doble de área visible y permite cerrar su PiP", async () => {
  const escenario = simularNavegador({
    reproducciones: ["activo", "activo"],
    rectangulos: [
      { left: 0, top: 0, right: 320, bottom: 180 },
      { left: 0, top: 200, right: 640, bottom: 380 },
    ],
  });

  await escenario.pulsar();
  assert.equal(escenario.documento.pictureInPictureElement, escenario.videos[1]);
  await escenario.pulsar();

  assert.deepEqual(escenario.operaciones, [["abrir", 1], ["cerrar"]]);
});

test("compara la parte de cada reproductor que queda dentro de la ventana", async () => {
  const escenario = simularNavegador({
    reproducciones: ["activo", "activo"],
    rectangulos: [
      { left: 700, top: 400, right: 1500, bottom: 950 },
      { left: 0, top: 0, right: 320, bottom: 180 },
    ],
  });

  await escenario.pulsar();

  assert.deepEqual(escenario.operaciones, [["abrir", 1]]);
});

test("descarta un reproductor oculto al comparar videos activos", async () => {
  const escenario = simularNavegador({
    reproducciones: ["activo", "activo"],
    indicesOcultos: [1],
    rectangulos: [undefined, { left: 0, top: 0, right: 720, bottom: 405 }],
  });

  await escenario.pulsar();

  assert.deepEqual(escenario.operaciones, [["abrir", 0]]);
});

const casosConAviso = [
  ["sin video", {}, "No hay videos en esta pestaña"],
  [
    "cuando Picture-in-Picture está deshabilitado",
    { reproducciones: ["activo"], pipHabilitado: false },
    "Picture-in-Picture no está disponible en esta pestaña.",
  ],
  [
    "con videos sin cargar o terminados",
    { reproducciones: ["sinCargar", "terminado"] },
    "El video aún no está listo. Reprodúcelo y vuelve a pulsar Tabinet Man.",
  ],
  [
    "con varios videos activos",
    { reproducciones: ["activo", "activo"] },
    "Reproduce solo el video que quieres abrir o deja un solo reproductor visible.",
  ],
  [
    "si el video más grande no alcanza el doble del otro",
    {
      reproducciones: ["activo", "activo"],
      rectangulos: [undefined, { left: 0, top: 200, right: 500, bottom: 380 }],
    },
    "Reproduce solo el video que quieres abrir o deja un solo reproductor visible.",
  ],
  [
    "si todos los videos activos están fuera de la ventana",
    {
      reproducciones: ["activo", "activo"],
      rectangulos: [
        { left: 0, top: 650, right: 320, bottom: 830 },
        { left: 0, top: 850, right: 640, bottom: 1210 },
      ],
    },
    "Reproduce solo el video que quieres abrir o deja un solo reproductor visible.",
  ],
  [
    "cuando el navegador rechaza la apertura",
    { reproducciones: ["activo"], errorAlAbrir: new Error("Apertura rechazada") },
    "No se pudo abrir Picture-in-Picture",
    "!",
  ],
  [
    "cuando el navegador rechaza el cierre",
    {
      reproducciones: ["activo"],
      indiceFlotante: 0,
      errorAlCerrar: new Error("Cierre rechazado"),
    },
    "No se pudo cerrar Picture-in-Picture",
    "!",
  ],
  [
    "cuando la pestaña está restringida",
    { errorAlInyectar: new Error("Página restringida") },
    "Tabinet Man no pudo acceder a esta pestaña.",
    "!",
  ],
];

for (const [caso, opciones, mensaje, insignia = "i"] of casosConAviso) {
  test(`muestra un aviso ${caso}`, async () => {
    const escenario = simularNavegador(opciones);

    await escenario.pulsar();

    assert.deepEqual(escenario.avisos, { titulo: mensaje, insignia });
  });
}

test("un intento exitoso quita el aviso previo", async () => {
  const escenario = simularNavegador({ reproducciones: ["sinCargar"] });
  await escenario.pulsar();
  assert.equal(escenario.avisos.insignia, "i");

  escenario.videos[0].readyState = 1;
  await escenario.pulsar();

  assert.deepEqual(escenario.avisos, { titulo: tituloPredeterminado, insignia: "" });
});

test("muestra el consejo inicial una vez y conserva el cierre con el segundo clic", async () => {
  const almacenamiento = {};
  const escenario = simularNavegador({ reproducciones: ["activo"], almacenamiento });

  await escenario.pulsar();
  assert.deepEqual(escenario.avisosIniciales, ["documento-prueba"]);
  assert.equal(almacenamiento.avisoPiPAutomaticoMostrado, true);

  await escenario.pulsar();
  assert.equal(escenario.documento.pictureInPictureElement, null);
  await escenario.pulsar();
  assert.deepEqual(escenario.avisosIniciales, ["documento-prueba"]);

  const navegadorReiniciado = simularNavegador({ reproducciones: ["pausado"], almacenamiento });
  await navegadorReiniciado.pulsar();
  assert.deepEqual(navegadorReiniciado.avisosIniciales, []);
});

test("un fallo del consejo inicial no altera PiP ni consume el aviso", async () => {
  const almacenamiento = {};
  const escenario = simularNavegador({
    reproducciones: ["pausado"],
    almacenamiento,
    errorAlMostrarAviso: new Error("No se pudo mostrar el aviso"),
  });

  await escenario.pulsar();

  assert.equal(escenario.documento.pictureInPictureElement, escenario.videos[0]);
  assert.deepEqual(escenario.avisos, { titulo: tituloPredeterminado, insignia: "" });
  assert.deepEqual(almacenamiento, {});
});

test("un segundo clic mientras hay una solicitud activa no revierte la acción", async () => {
  let terminarInyeccion;
  const inyeccion = new Promise((resolver) => { terminarInyeccion = resolver; });
  const escenario = simularNavegador({
    reproducciones: ["activo"],
    antesDeInyectar: () => inyeccion,
  });

  const primerClic = escenario.pulsar();
  const segundoClic = escenario.pulsar();
  terminarInyeccion();
  await Promise.all([primerClic, segundoClic]);

  assert.deepEqual(escenario.operaciones, [["abrir", 0]]);
  assert.equal(escenario.documento.pictureInPictureElement, escenario.videos[0]);
});

test("el menú del icono permite abrir el flotante y minimizar la ventana", async () => {
  const escenario = simularNavegador({ reproducciones: ["activo"] });
  await escenario.instalar();
  await escenario.instalar();

  assert.equal(escenario.opcionesMenu.length, 1);
  const [opcion] = escenario.opcionesMenu;
  assert.equal(opcion.title, "Minimizar con PiP");
  assert.deepEqual(Array.from(opcion.contexts), ["action"]);
  await escenario.pulsarMenu(opcion.id);

  assert.deepEqual(escenario.operaciones, [["abrir", 0], ["minimizar", 3]]);
  assert.equal(escenario.documento.pictureInPictureElement, escenario.videos[0]);
});

test("el atajo espera a que el flotante se abra antes de minimizar", async () => {
  let confirmarApertura;
  const apertura = new Promise((resolver) => { confirmarApertura = resolver; });
  const escenario = simularNavegador({
    reproducciones: ["activo"],
    antesDeAbrir: () => apertura,
  });

  const solicitud = escenario.minimizar();
  await new Promise(setImmediate);
  try {
    assert.deepEqual(escenario.operaciones, [["abrir", 0]]);
    assert.equal(escenario.documento.pictureInPictureElement, null);
  } finally {
    confirmarApertura();
  }
  await solicitud;

  assert.deepEqual(escenario.operaciones, [["abrir", 0], ["minimizar", 3]]);
  assert.equal(escenario.documento.pictureInPictureElement, escenario.videos[0]);
  assert.deepEqual(escenario.avisosIniciales, []);
});

test("el atajo conserva el flotante que ya estaba abierto, incluso en pausa", async () => {
  const escenario = simularNavegador({ reproducciones: ["pausado"], indiceFlotante: 0 });

  await escenario.minimizar();

  assert.deepEqual(escenario.operaciones, [["minimizar", 3]]);
  assert.equal(escenario.documento.pictureInPictureElement, escenario.videos[0]);
});

test("el atajo conserva el aviso y la ventana si la pestaña no tiene video", async () => {
  const escenario = simularNavegador();

  await escenario.minimizar();

  assert.deepEqual(escenario.operaciones, []);
  assert.deepEqual(escenario.avisos, { titulo: "No hay videos en esta pestaña", insignia: "i" });
});

test("el atajo no minimiza si el navegador rechaza la apertura de PiP", async () => {
  const escenario = simularNavegador({
    reproducciones: ["activo"],
    errorAlAbrir: new Error("Apertura rechazada"),
  });

  await escenario.minimizar();

  assert.deepEqual(escenario.operaciones, [["abrir", 0]]);
  assert.equal(escenario.avisos.titulo, "No se pudo abrir Picture-in-Picture");
});

test("el atajo no minimiza si el reproductor carece de la API de PiP", async () => {
  const escenario = simularNavegador({ reproducciones: ["activo"] });
  escenario.videos[0].requestPictureInPicture = undefined;

  await escenario.minimizar();

  assert.deepEqual(escenario.operaciones, []);
  assert.deepEqual(escenario.avisos, {
    titulo: "Picture-in-Picture no está disponible en esta pestaña.",
    insignia: "i",
  });
});

test("el atajo no abre PiP ni minimiza si la página cambia después de cargar los scripts", async () => {
  const escenario = simularNavegador({
    reproducciones: ["activo"],
    navegarDespuesDeCargar: true,
  });

  await escenario.minimizar();

  assert.deepEqual(escenario.operaciones, []);
  assert.deepEqual(escenario.avisos, {
    titulo: "Tabinet Man no pudo acceder a esta pestaña.",
    insignia: "!",
  });
});

test("el atajo conserva PiP y muestra un aviso si falla la minimización", async () => {
  const escenario = simularNavegador({
    reproducciones: ["activo"],
    errorAlMinimizar: new Error("Minimización rechazada"),
  });

  await escenario.minimizar();

  assert.equal(escenario.documento.pictureInPictureElement, escenario.videos[0]);
  assert.deepEqual(escenario.avisos, {
    titulo: "PiP está abierto. No se pudo minimizar la ventana.",
    insignia: "!",
  });
});

for (const [caso, pestana] of [
  ["deja de estar activa", { active: false, windowId: 3 }],
  ["se mueve a otra ventana", { active: true, windowId: 4 }],
]) {
  test(`el atajo no minimiza la ventana original si la pestaña ${caso}`, async () => {
    const escenario = simularNavegador({
      reproducciones: ["activo"],
      pestanaTrasApertura: pestana,
    });

    await escenario.minimizar();

    assert.deepEqual(escenario.operaciones, [["abrir", 0]]);
  });
}

test("localiza los mensajes y el menú en inglés y mantiene el flujo de PiP", async () => {
  const escenario = simularNavegador({ idioma: "en-US" });
  await escenario.instalar();
  assert.equal(escenario.opcionesMenu[0].title, "Minimize with PiP");
  await escenario.pulsar();
  assert.deepEqual(escenario.avisos, { titulo: "There are no videos in this tab", insignia: "i" });
  const video = simularNavegador({ idioma: "en", reproducciones: ["pausado"] });
  await video.pulsar();
  assert.equal(video.avisos.titulo, "Open or close Picture-in-Picture");
  await video.pulsar();
  assert.deepEqual(video.operaciones, [["abrir", 0], ["cerrar"]]);
});

test("al reiniciar el navegador se renueva el menú en el idioma activo sin duplicarlo", async () => {
  const escenario = simularNavegador({ idioma: "en" });
  await escenario.instalar();
  escenario.opcionesMenu[0].title = "Minimizar con PiP";
  await escenario.iniciar();

  assert.equal(escenario.opcionesMenu.length, 1);
  assert.equal(escenario.opcionesMenu[0].title, "Minimize with PiP");
});


test("los errores de PiP no registran la dirección de la página", async () => {
  const detalle = "https://example.org/video?identificador=prueba";
  for (const opciones of [
    { errorAlInyectar: new Error(detalle) },
    { reproducciones: ["activo"], errorAlAbrir: new Error(detalle) },
    { reproducciones: ["activo"], indiceFlotante: 0, errorAlCerrar: new Error(detalle) },
  ]) {
    const escenario = simularNavegador(opciones);
    await escenario.pulsar();
    assert.equal(escenario.avisos.insignia, "!");
    assert.ok(!JSON.stringify(escenario.registros).includes(detalle));
    assert.ok(!escenario.avisos.titulo.includes(detalle));
  }
});
