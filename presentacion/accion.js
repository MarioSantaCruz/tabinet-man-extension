chrome.action.onClicked.addListener(async (pestana) => {
  try {
    const [ejecucion] = await chrome.scripting.executeScript({
      target: { tabId: pestana.id },
      files: ["datos/videoPagina.js", "negocio/activarPiP.js"],
    });

    if (ejecucion?.result) {
      console.warn("Tabinet Man no pudo abrir Picture-in-Picture.", ejecucion.result);
    }
  } catch (error) {
    console.warn("Tabinet Man no pudo acceder a la pestaña activa.", error);
  }
});
