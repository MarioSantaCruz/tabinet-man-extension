const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { join } = require("node:path");
const { test } = require("node:test");
const vm = require("node:vm");

const raiz = join(__dirname, "..");
const manifiesto = require("../manifest.json");
const tituloPredeterminado = manifiesto.action.default_title;
const codigoPresentacion = readFileSync(
  join(raiz, manifiesto.background.service_worker),
  "utf8",
);

function simularNavegador({
  reproducciones = [],
  rectangulos = [],
  indicesOcultos = [],
  indiceFlotante,
  errorAlAbrir,
  errorAlCerrar,
  errorAlInyectar,
  errorAlCrearAyuda,
  errorAlMinimizar,
  errorAlMostrarAviso,
  antesDeAbrir,
  antesDeInyectar,
  navegarDespuesDeCargar = false,
  pestanaAntesDeMinimizar,
  pipHabilitado = true,
  almacenamiento = {},
  urlPestana,
} = {}) {
  const operaciones = [];
  const avisosIniciales = [];
  const ayudas = [];
  const pestana = { id: 1, windowId: 3, active: true, url: urlPestana };
  const avisos = { titulo: tituloPredeterminado, insignia: "" };
  let idDocumentoActual = "documento-prueba";
  const videos = reproducciones.map((estado, indice) => ({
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
    },
  }));
  const documento = {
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
    document: documento,
    window: { innerWidth: 800, innerHeight: 600 },
    HTMLMediaElement: { HAVE_METADATA: 1 },
  });
  let alPulsar;
  let alInstalar;
  let alEjecutarComando;
  let alPulsarMenu;
  const opcionesMenu = [];
  const chrome = {
    runtime: {
      getManifest: () => manifiesto,
      getURL: (ruta) => `chrome-extension://prueba/${ruta}`,
      onInstalled: {
        addListener(funcion) {
          alInstalar = funcion;
        },
      },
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
        return pestanaAntesDeMinimizar ?? pestana;
      },
    },
    windows: {
      async create(opciones) {
        if (errorAlCrearAyuda) throw errorAlCrearAyuda;
        ayudas.push(["ventana", opciones]);
      },
      async update(idVentana, opciones) {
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
          if (errorAlMostrarAviso) throw errorAlMostrarAviso;
          assert.ok(documento.pictureInPictureElement);
          avisosIniciales.push(idDocumentoActual);
          return [{ result: true }];
        }
        if (files) {
          await antesDeInyectar?.();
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

        const llamada = `(${func.toString()})(...${JSON.stringify(args)})`;
        const resultado = vm.runInContext(llamada, contextoPagina);
        return [{ result: await resultado }];
      },
    },
  };

  vm.runInNewContext(codigoPresentacion, {
    chrome,
    console: { warn() {} },
  });

  return {
    avisos,
    avisosIniciales,
    ayudas,
    documento,
    operaciones,
    opcionesMenu,
    videos,
    instalar: () => alInstalar(),
    pulsar: (...datosClic) => alPulsar(pestana, ...datosClic),
    pulsarMenu: (menuItemId) => alPulsarMenu({ menuItemId }, pestana),
    minimizar: () => alEjecutarComando("minimizar-con-pip", pestana),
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
    "Reproduce el video y vuelve a pulsar Tabinet Man.",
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
      pestanaAntesDeMinimizar: pestana,
    });

    await escenario.minimizar();

    assert.deepEqual(escenario.operaciones, [["abrir", 0]]);
  });
}
