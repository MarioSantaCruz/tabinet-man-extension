const tituloPredeterminado = chrome.runtime.getManifest().action.default_title;
const mensajes = {
  correcto: "",
  sinVideo: "No hay videos en esta pestaña",
  sinReproduccion: "Reproduce un video y vuelve a intentar",
  variosVideos: "Deja un solo video en reproducción y vuelve a intentar",
  errorPiP: "No se pudo abrir Picture-in-Picture",
  errorCierrePiP: "No se pudo cerrar Picture-in-Picture",
  errorAcceso: "Tabinet Man no pudo acceder a esta pestaña.",
};
const solicitudesActivas = new Set();

async function solicitarPiP(idPestana) {
  try {
    const [ejecucion] = await chrome.scripting.executeScript({
      target: { tabId: idPestana },
      files: ["datos/videoPagina.js", "negocio/alternarPiP.js"],
    });
    return ejecucion?.result ?? { estado: "errorPiP" };
  } catch (error) {
    return { estado: "errorAcceso", detalle: error.message };
  }
}

chrome.action.onClicked.addListener(async ({ id: idPestana }) => {
  if (idPestana === undefined || solicitudesActivas.has(idPestana)) {
    return;
  }

  solicitudesActivas.add(idPestana);
  try {
    const { estado, detalle } = await solicitarPiP(idPestana);
    const mensaje = mensajes[estado];
    if (detalle) {
      console.warn(mensaje, detalle);
    }

    await Promise.all([
      chrome.action.setTitle({
        tabId: idPestana,
        title: mensaje || tituloPredeterminado,
      }),
      chrome.action.setBadgeText({
        tabId: idPestana,
        text: mensaje ? "!" : "",
      }),
    ]);
  } catch (error) {
    console.warn("Tabinet Man no pudo actualizar el icono.", error);
  } finally {
    solicitudesActivas.delete(idPestana);
  }
});
