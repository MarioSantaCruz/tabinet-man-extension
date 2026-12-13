/* SPDX-FileCopyrightText: 2026 Mario Santacruz
 * SPDX-License-Identifier: GPL-3.0-only
 */
const tituloPredeterminado = chrome.runtime.getManifest().action.default_title;
const idMinimizarConPiP = "minimizar-con-pip";
const avisos = {
  sinVideo: "No hay videos en esta pestaña",
  videoNoDisponible: "Reproduce el video y vuelve a pulsar Tabinet Man.",
  pipNoDisponible: "Picture-in-Picture no está disponible en esta pestaña.",
  variosVideos: "Reproduce solo el video que quieres abrir o deja un solo reproductor visible.",
};
const errores = {
  errorPiP: "No se pudo abrir Picture-in-Picture",
  errorCierrePiP: "No se pudo cerrar Picture-in-Picture",
  errorAcceso: "Tabinet Man no pudo acceder a esta pestaña.",
  errorMinimizar: "PiP está abierto. No se pudo minimizar la ventana.",
};
const solicitudesActivas = new Set();
let mostrandoAvisoInicial = false;

async function solicitarPiP(idPestana, conservarAbierto) {
  try {
    const [carga] = await chrome.scripting.executeScript({
      target: { tabId: idPestana },
      files: ["datos/videoPagina.js", "negocio/gestionarPiP.js"],
    });
    if (!carga?.documentId) {
      return { estado: "errorAcceso" };
    }

    const destino = { tabId: idPestana, documentIds: [carga.documentId] };
    const [ejecucion] = await chrome.scripting.executeScript({
      target: destino,
      func: (conservar) => gestionarPiP({ conservarAbierto: conservar }),
      args: [conservarAbierto],
    });
    return ejecucion?.result ? { ...ejecucion.result, destino } : { estado: "errorPiP" };
  } catch (error) {
    return { estado: "errorAcceso", detalle: error.message };
  }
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

    const [ejecucion] = await chrome.scripting.executeScript({
      target: destino,
      files: ["presentacion/avisoPiP.js"],
    });
    if (ejecucion?.result) {
      await chrome.storage.local.set({ avisoPiPAutomaticoMostrado: true });
    }
  } catch (error) {
    console.warn("Tabinet Man no pudo mostrar el aviso inicial.", error);
  } finally {
    mostrandoAvisoInicial = false;
  }
}

async function minimizarVentana(idPestana, idVentana) {
  try {
    const pestanaActual = await chrome.tabs.get(idPestana);
    if (pestanaActual.active && pestanaActual.windowId === idVentana) {
      await chrome.windows.update(idVentana, { state: "minimized" });
    }
    return { estado: "correcto" };
  } catch (error) {
    return { estado: "errorMinimizar", detalle: error.message };
  }
}

async function ejecutarAccion({ id: idPestana, windowId: idVentana }, minimizar = false) {
  if (idPestana === undefined || solicitudesActivas.has(idPestana)) {
    return;
  }

  solicitudesActivas.add(idPestana);
  try {
    let resultado = await solicitarPiP(idPestana, minimizar);
    if (minimizar && resultado.estado === "correcto") {
      resultado = await minimizarVentana(idPestana, idVentana);
    }

    const { estado, detalle, abrioVentana, destino } = resultado;
    const mensaje = avisos[estado] ?? errores[estado] ?? tituloPredeterminado;
    const insignia = avisos[estado] ? "i" : errores[estado] ? "!" : "";
    if (detalle) {
      console.warn(mensaje, detalle);
    }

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

    if (!minimizar && abrioVentana) {
      await mostrarAvisoInicial(destino);
    }
  } catch (error) {
    console.warn("Tabinet Man no pudo actualizar el icono.", error);
  } finally {
    solicitudesActivas.delete(idPestana);
  }
}

chrome.action.onClicked.addListener(ejecutarAccion);

chrome.runtime.onInstalled.addListener(async () => {
  await chrome.contextMenus.removeAll();
  chrome.contextMenus.create({
    id: idMinimizarConPiP,
    title: "Minimizar con PiP",
    contexts: ["action"],
  });
});

chrome.runtime.onMessage.addListener((mensaje, remitente, responder) => {
  if (mensaje?.tipo === "abrirGuiaPiP" && remitente.id === chrome.runtime.id && remitente.tab) {
    chrome.runtime.openOptionsPage()
      .then(() => responder(true), () => responder(false));
    return true;
  }
});

function atenderComandoMinimizar(idComando, pestana) {
  if (idComando === idMinimizarConPiP && pestana?.windowId >= 0) {
    return ejecutarAccion(pestana, true);
  }
}

chrome.commands.onCommand.addListener(atenderComandoMinimizar);
chrome.contextMenus.onClicked.addListener(({ menuItemId }, pestana) =>
  atenderComandoMinimizar(menuItemId, pestana),
);
