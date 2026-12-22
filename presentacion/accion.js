const tituloPredeterminado = chrome.i18n.getMessage("alternarPiP");
const idMinimizarConPiP = "minimizar-con-pip";
const idCerrarPiP = "cerrar-pip";
const esFirefox = chrome.runtime.getURL("").startsWith("moz-extension:");
const avisos = {
  sinVideo: chrome.i18n.getMessage("sinVideo"),
  videoNoDisponible: chrome.i18n.getMessage("videoNoDisponible"),
  pipNoDisponible: chrome.i18n.getMessage("pipNoDisponible"),
  variosVideos: chrome.i18n.getMessage("variosVideos"),
  faltaPermiso: chrome.i18n.getMessage("faltaPermiso"),
};
const errores = {
  errorPiP: chrome.i18n.getMessage("errorPiP"),
  errorCierrePiP: chrome.i18n.getMessage("errorCierrePiP"),
  errorAcceso: chrome.i18n.getMessage("errorAcceso"),
  errorMinimizar: chrome.i18n.getMessage("errorMinimizar"),
};
const solicitudesActivas = new Set();
let mostrandoAvisoInicial = false;

async function solicitarPiP({ id: idPestana, url }, opciones) {
  let carga;
  try {
    [carga] = await chrome.scripting.executeScript({
      target: { tabId: idPestana },
      files: ["datos/videoPagina.js", "negocio/gestionarPiP.js"],
    });
  } catch (error) {
    const detalle = error.message;
    const sitioWeb = !url || /^https?:\/\//i.test(url);
    const faltaPermisoFirefox = /^Missing host permission for the tab\b/i.test(detalle);
    const faltaPermisoChromium = /^Cannot access contents of (?:the page|url "https?:\/\/)/i.test(detalle) &&
      /Extension manifest must request permission to access (?:this|the respective) host\b/i.test(detalle);
    return sitioWeb && (faltaPermisoFirefox || faltaPermisoChromium)
      ? { estado: "faltaPermiso" }
      : { estado: "errorAcceso" };
  }

  if (!carga?.documentId) {
    return { estado: "errorAcceso" };
  }

  const destino = { tabId: idPestana, documentIds: [carga.documentId] };
  try {
    const [ejecucion] = await chrome.scripting.executeScript({
      target: destino,
      func: (opciones) => gestionarPiP(opciones),
      args: [opciones],
    });
    let resultado = ejecucion?.result;
    if (esFirefox && resultado?.estado === "errorPiP" && resultado.nombreError === "NotAllowedError") {
      // Firefox puede exigir un clic dentro de la página
      resultado = await ejecutarAviso(destino, (minimizar) => pedirClicPiP(minimizar), [opciones.conservarAbierto]);
    }
    return resultado ? { ...resultado, destino } : { estado: "errorPiP" };
  } catch {
    return { estado: "errorAcceso" };
  }
}

async function mostrarAyudaAcceso({ windowId, incognito }) {
  const url = `${chrome.runtime.getURL("presentacion/accesoPiP.html")}?ventana=${windowId}`;
  try {
    await chrome.windows.create({ url, type: "popup", width: 460, height: 420, incognito: Boolean(incognito) });
  } catch {
    await chrome.tabs.create({ url, windowId });
  }
}

async function ejecutarAviso(destino, func, args = []) {
  await chrome.scripting.executeScript({ target: destino, files: ["presentacion/avisoPiP.js"] });
  const [ejecucion] = await chrome.scripting.executeScript({ target: destino, func, args });
  return ejecucion?.result;
}

async function mostrarAvisoInicial(destino) {
  if (mostrandoAvisoInicial) {
    return;
  }

  mostrandoAvisoInicial = true;
  try {
    const { avisoPiPAutomaticoMostrado } = await chrome.storage.local.get("avisoPiPAutomaticoMostrado");
    if (avisoPiPAutomaticoMostrado) {
      return;
    }

    if (await ejecutarAviso(destino, () => mostrarConsejoPiP())) {
      await chrome.storage.local.set({ avisoPiPAutomaticoMostrado: true });
    }
  } catch {
    console.warn("Tabinet Man no pudo mostrar el aviso inicial.");
  } finally {
    mostrandoAvisoInicial = false;
  }
}

async function devolverFocoFirefox(destino, idVentana) {
  try {
    const inicio = Date.now();
    const [estado] = await chrome.scripting.executeScript({
      target: destino,
      func: () => paginaSinFocoConPiP(),
    });
    if (!estado?.result) return;

    const [pestana, ventana] = await Promise.all([
      chrome.tabs.get(destino.tabId),
      chrome.windows.getLastFocused(),
    ]);
    if (!pestana.active || pestana.windowId !== idVentana || ventana.id !== idVentana) return;
    if (ventana.focused || ventana.state === "minimized") return;
    // No recuperar el foco si la página tardó en responder
    if (Date.now() - inicio > 250) return;
    await chrome.windows.update(idVentana, { focused: true });
  } catch {
    console.info("Tabinet Man no pudo devolver el foco a Firefox.");
  }
}

async function minimizarVentana(idPestana, idVentana) {
  try {
    const pestanaActual = await chrome.tabs.get(idPestana);
    if (pestanaActual.active && pestanaActual.windowId === idVentana) {
      await chrome.windows.update(idVentana, { state: "minimized" });
    }
    return { estado: "correcto" };
  } catch {
    return { estado: "errorMinimizar" };
  }
}

async function ejecutarAccion(pestana, { minimizar = false, soloCerrar = false } = {}) {
  const { id: idPestana, windowId: idVentana } = pestana;
  if (idPestana === undefined || solicitudesActivas.has(idPestana)) {
    return;
  }

  solicitudesActivas.add(idPestana);
  let resultado;
  try {
    resultado = await solicitarPiP(pestana, { conservarAbierto: minimizar, soloCerrar });
    if (minimizar && resultado.estado === "correcto") {
      resultado = await minimizarVentana(idPestana, idVentana);
    }
  } finally {
    // Liberar la pestaña antes de actualizar el icono o mostrar la guía
    solicitudesActivas.delete(idPestana);
  }

  try {
    const { estado, abrioVentana, destino } = resultado;
    const mensaje = avisos[estado] ?? errores[estado] ?? tituloPredeterminado;
    const insignia = avisos[estado] ? "i" : errores[estado] ? "!" : "";

    await Promise.all([
      chrome.action.setTitle({
        tabId: idPestana,
        title: mensaje,
      }),
      chrome.action.setBadgeText({
        tabId: idPestana,
        text: insignia,
      }),
    ]);

    if (estado === "faltaPermiso" && !soloCerrar) {
      await mostrarAyudaAcceso(pestana);
    } else if (!minimizar && abrioVentana) {
      if (esFirefox) await devolverFocoFirefox(destino, idVentana);
      await mostrarAvisoInicial(destino);
    }
  } catch {
    console.warn("Tabinet Man no pudo actualizar el icono.");
  }
}

chrome.action.onClicked.addListener((pestana) => ejecutarAccion(pestana));

async function registrarMenu() {
  await chrome.contextMenus.removeAll();
  chrome.contextMenus.create({
    id: idMinimizarConPiP,
    title: chrome.i18n.getMessage("minimizarPiP"),
    contexts: ["action"],
  });
}

chrome.runtime.onInstalled.addListener(registrarMenu);
chrome.runtime.onStartup.addListener(registrarMenu);

chrome.runtime.onMessage.addListener((mensaje, remitente, responder) => {
  if (mensaje?.tipo === "abrirGuiaPiP" && remitente.id === chrome.runtime.id && remitente.tab) {
    chrome.runtime.openOptionsPage()
      .then(() => responder(true), () => responder(false));
    return true;
  }
});

function atenderComando(idComando, pestana) {
  if (!Number.isInteger(pestana?.windowId) || pestana.windowId < 0) return;

  if (idComando === idCerrarPiP) {
    return ejecutarAccion(pestana, { soloCerrar: true });
  }
  if (idComando === idMinimizarConPiP) {
    return ejecutarAccion(pestana, { minimizar: true });
  }
}

chrome.commands.onCommand.addListener(atenderComando);
chrome.contextMenus.onClicked.addListener(({ menuItemId }, pestana) =>
  atenderComando(menuItemId, pestana),
);
