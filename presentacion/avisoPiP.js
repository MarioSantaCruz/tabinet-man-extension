(() => {
  const videoFlotante = document.pictureInPictureElement;
  if (!videoFlotante || document.hidden) {
    return false;
  }

  const aviso = document.createElement("div");
  const sombra = aviso.attachShadow({ mode: "closed" });
  const estilos = new CSSStyleSheet();
  estilos.replaceSync(`
    aside {
      box-sizing: border-box;
      position: fixed;
      top: 16px;
      right: 16px;
      z-index: 2147483647;
      width: min(320px, calc(100vw - 32px));
      padding: 16px;
      color: #241e1a;
      background: #fffdfa;
      border: 1px solid #d8cfc8;
      border-radius: 12px;
      box-shadow: 0 4px 18px #0003;
      font: 14px/1.45 system-ui, sans-serif;
    }
    strong { display: block; padding-right: 32px; font-size: 15px; }
    p { margin: 6px 0 12px; }
    button { cursor: pointer; font: inherit; }
    button:focus-visible { outline: 2px solid #1760a5; outline-offset: 3px; }
    .guia { border: 0; border-radius: 6px; padding: 7px 12px; color: white; background: #9c3422; }
    .cerrar {
      position: absolute;
      top: 8px;
      right: 8px;
      width: 32px;
      height: 32px;
      border: 0;
      border-radius: 6px;
      background: transparent;
      color: inherit;
      font-size: 20px;
    }
    .cerrar:hover { background: #eee7e1; }
  `);
  sombra.adoptedStyleSheets = [estilos];

  const contenido = document.createElement("aside");
  contenido.setAttribute("aria-label", "Aviso de Tabinet Man");
  const titulo = document.createElement("strong");
  titulo.textContent = "PiP automático en Brave";
  const texto = document.createElement("p");
  texto.setAttribute("role", "status");
  texto.textContent = "Puedes configurar el flotante para que se abra al cambiar de ventana.";

  const verGuia = document.createElement("button");
  verGuia.type = "button";
  verGuia.className = "guia";
  verGuia.textContent = "Ver cómo activarlo";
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
