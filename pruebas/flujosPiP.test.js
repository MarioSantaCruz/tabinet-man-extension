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
  indiceFlotante,
  errorAlAbrir,
  errorAlCerrar,
  errorAlInyectar,
  antesDeInyectar,
} = {}) {
  const operaciones = [];
  const avisos = { titulo: tituloPredeterminado, insignia: "" };
  const videos = reproducciones.map((estado, indice) => ({
    paused: estado === "pausado",
    ended: estado === "terminado",
    async requestPictureInPicture() {
      operaciones.push(["abrir", indice]);
      if (errorAlAbrir) throw errorAlAbrir;
      documento.pictureInPictureElement = this;
    },
  }));
  const documento = {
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
  const contextoPagina = vm.createContext({ document: documento });
  let alPulsar;
  const chrome = {
    runtime: { getManifest: () => manifiesto },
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
    scripting: {
      async executeScript({ target, files }) {
        assert.equal(target.tabId, 1);
        if (errorAlInyectar) throw errorAlInyectar;
        await antesDeInyectar?.();

        let resultado;
        for (const ruta of files) {
          const codigo = readFileSync(join(raiz, ruta), "utf8");
          resultado = vm.runInContext(codigo, contextoPagina, { filename: ruta });
        }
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
    documento,
    operaciones,
    videos,
    pulsar: () => alPulsar({ id: 1 }),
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

test("cierra el PiP de la pestaña incluso si el video flotante está en pausa", async () => {
  const escenario = simularNavegador({
    reproducciones: ["pausado", "activo", "activo"],
    indiceFlotante: 0,
  });

  await escenario.pulsar();

  assert.deepEqual(escenario.operaciones, [["cerrar"]]);
  assert.equal(escenario.documento.pictureInPictureElement, null);
});

const casosConAviso = [
  ["sin video", {}, "No hay videos en esta pestaña"],
  [
    "con videos en pausa o terminados",
    { reproducciones: ["pausado", "terminado"] },
    "Reproduce un video y vuelve a intentar",
  ],
  [
    "con varios videos activos",
    { reproducciones: ["activo", "activo"] },
    "Deja un solo video en reproducción y vuelve a intentar",
  ],
  [
    "cuando Brave rechaza la apertura",
    { reproducciones: ["activo"], errorAlAbrir: new Error("Apertura rechazada") },
    "No se pudo abrir Picture-in-Picture",
  ],
  [
    "cuando Brave rechaza el cierre",
    {
      reproducciones: ["activo"],
      indiceFlotante: 0,
      errorAlCerrar: new Error("Cierre rechazado"),
    },
    "No se pudo cerrar Picture-in-Picture",
  ],
  [
    "cuando la pestaña está restringida",
    { errorAlInyectar: new Error("Página restringida") },
    "Tabinet Man no pudo acceder a esta pestaña.",
  ],
];

for (const [caso, opciones, mensaje] of casosConAviso) {
  test(`muestra un aviso ${caso}`, async () => {
    const escenario = simularNavegador(opciones);

    await escenario.pulsar();

    assert.deepEqual(escenario.avisos, { titulo: mensaje, insignia: "!" });
  });
}

test("un intento exitoso quita el aviso previo", async () => {
  const escenario = simularNavegador({ reproducciones: ["pausado"] });
  await escenario.pulsar();
  assert.equal(escenario.avisos.insignia, "!");

  escenario.videos[0].paused = false;
  await escenario.pulsar();

  assert.deepEqual(escenario.avisos, { titulo: tituloPredeterminado, insignia: "" });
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
