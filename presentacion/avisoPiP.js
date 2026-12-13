/* SPDX-FileCopyrightText: 2026 Mario Santacruz
 * SPDX-License-Identifier: GPL-3.0-only
 */
(() => {
  const videoFlotante = document.pictureInPictureElement;
  if (!videoFlotante || document.hidden) {
    return false;
  }

  const aviso = document.createElement("div");
  const sombra = aviso.attachShadow({ mode: "closed" });
  const estilos = new CSSStyleSheet();
  estilos.replaceSync(`
    :host { all: initial; }
    aside {
      box-sizing: border-box;
      position: fixed;
      top: 16px;
      right: 16px;
      z-index: 2147483647;
      width: min(320px, calc(100vw - 32px));
      padding: 16px;
      color: #1d0518;
      background: #fff4cc;
      border: 1px solid #7d0f1f;
      border-radius: 10px;
      box-shadow: 0 3px 0 #1d0518;
      font: 14px/1.45 ui-monospace, Consolas, monospace;
    }
    strong { display: block; padding-right: 32px; color: #7d0f1f; }
    p { margin: 6px 0 12px; overflow-wrap: anywhere; }
    button { cursor: pointer; font: inherit; }
    button:focus-visible { outline: 2px solid #30675d; outline-offset: 3px; }
    .guia { border: 1px solid #7d0f1f; border-radius: 6px; padding: 7px 12px; color: #fff9e8; background: #7d0f1f; }
    .guia:hover:not(:disabled) { color: #1d0518; background: #ffaf00; }
    .guia:disabled { opacity: .65; cursor: wait; }
    .cerrar {
      position: absolute;
      top: 8px;
      right: 8px;
      width: 32px;
      height: 32px;
      border: 0;
      border-radius: 4px;
      background: transparent;
      color: inherit;
      font-size: 20px;
    }
    .cerrar:hover { background: #f5dfad; }
  `);
  sombra.adoptedStyleSheets = [estilos];

  const contenido = document.createElement("aside");
  contenido.setAttribute("aria-label", "Aviso de Tabinet Man");
  const titulo = document.createElement("strong");
  titulo.textContent = "Guía de Tabinet Man";
  const texto = document.createElement("p");
  texto.setAttribute("role", "status");
  texto.textContent = "Consulta cómo usar el flotante y configurar los atajos.";

  const verGuia = document.createElement("button");
  verGuia.type = "button";
  verGuia.className = "guia";
  verGuia.textContent = "Abrir guía";
  verGuia.addEventListener("click", async (evento) => {
    if (!evento.isTrusted) {
      return;
    }

    verGuia.disabled = true;
    try {
      if (await chrome.runtime.sendMessage({ tipo: "abrirGuiaPiP" })) {
        aviso.remove();
        return;
      }
    } catch {
      // La extensión puede haberse recargado mientras el aviso estaba abierto.
    }
    texto.textContent = "No se pudo abrir la guía. Vuelve a intentarlo.";
    verGuia.disabled = false;
  });

  const cerrar = document.createElement("button");
  cerrar.type = "button";
  cerrar.className = "cerrar";
  cerrar.setAttribute("aria-label", "Cerrar aviso");
  cerrar.textContent = "×";
  cerrar.addEventListener("click", () => aviso.remove());

  contenido.append(titulo, texto, verGuia, cerrar);
  sombra.append(contenido);
  videoFlotante.addEventListener("leavepictureinpicture", () => aviso.remove(), { once: true });
  document.documentElement.append(aviso);
  return true;
})();
