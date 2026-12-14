"use strict";

async function prepararAcceso() {
  const ajustes = {
    brave: "brave://extensions/",
    chrome: "chrome://extensions/",
    edge: "edge://extensions/",
    firefox: "about:addons",
  };
  const navegador = await detectarNavegador();
  const url = ajustes[navegador];
  if (!url) return;

  const boton = document.querySelector("[data-abrir-ajustes]");
  const estado = document.querySelector("[data-estado-ajustes]");
  boton.textContent = navegador === "firefox" ? "Copiar about:addons" : "Abrir ajustes de extensiones";
  boton.addEventListener("click", async () => {
    try {
      if (navegador === "firefox") {
        await navigator.clipboard.writeText(url);
        estado.textContent = `Pega ${url} en la barra de direcciones de la ventana del video.`;
      } else {
        const windowId = Number(new URLSearchParams(location.search).get("ventana"));
        await chrome.tabs.create({ url, windowId });
        await chrome.windows.update(windowId, { focused: true });
        estado.textContent = "Se abrió la página de extensiones.";
      }
    } catch {
      estado.textContent = `Escribe ${url} en la barra de direcciones de la ventana del video.`;
    }
  });
  document.querySelector("[data-ajustes]").hidden = false;
}

prepararAcceso();
