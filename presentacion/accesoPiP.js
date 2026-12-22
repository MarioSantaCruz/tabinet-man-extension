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
  boton.textContent = navegador === "firefox" ? mensaje("copiarFirefox", "Copiar about:addons") : mensaje("abrirAjustes", "Abrir ajustes de extensiones");
  boton.addEventListener("click", async () => {
    try {
      if (navegador === "firefox") {
        await navigator.clipboard.writeText(url);
        estado.textContent = mensaje("pegarDireccion", `Pega ${url} en la barra de direcciones de la ventana del video.`, url);
      } else {
        const windowId = Number(new URLSearchParams(location.search).get("ventana"));
        await chrome.tabs.create({ url, windowId });
        estado.textContent = mensaje("ajustesAbiertos", "Se abrió la página de extensiones.");
        try {
          await chrome.windows.update(windowId, { focused: true });
        } catch {
          // La pestaña ya está abierta aunque falle el cambio de foco
        }
      }
    } catch {
      estado.textContent = mensaje("escribirDireccion", `Escribe ${url} en la barra de direcciones de la ventana del video.`, url);
    }
  });
  document.querySelector("[data-ajustes]").hidden = false;
}

prepararAcceso();
