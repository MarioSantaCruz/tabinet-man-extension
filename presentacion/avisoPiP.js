(() => {
  const videoFlotante = document.pictureInPictureElement;
  if (!videoFlotante || document.hidden) {
    return false;
  }

  const aviso = document.createElement("div");
  const sombra = aviso.attachShadow({ mode: "closed" });
  const estilos = new CSSStyleSheet();
  estilos.replaceSync(`
    :host {
      all: initial;
      --fondo: #fff4cc;
      --papel: #fff9e8;
      --papel-tostado: #f5dfad;
      --guinda: #7d0f1f;
      --mostaza: #ffaf00;
      --tinta: #1d0518;
      --foco: #30675d;
      --grosor-pixel: 3px;
    }
    aside {
      box-sizing: border-box;
      position: fixed;
      top: 16px;
      right: calc(16px + var(--grosor-pixel));
      z-index: 2147483647;
      width: min(320px, calc(100vw - 32px - 2 * var(--grosor-pixel)));
      padding: 16px;
      color: var(--tinta);
      background: var(--fondo);
      border-block: var(--grosor-pixel) solid var(--tinta);
      box-shadow: 0 var(--grosor-pixel) 0 var(--tinta);
      font: 14px/1.45 ui-monospace, Consolas, monospace;
    }
    aside::before {
      content: "";
      position: absolute;
      inset: 0 calc(-1 * var(--grosor-pixel));
      border-inline: var(--grosor-pixel) solid var(--tinta);
      pointer-events: none;
    }
    strong { display: block; padding-right: 32px; color: var(--guinda); }
    p { margin: 6px 0 12px; overflow-wrap: anywhere; }
    button { border-radius: 0; cursor: pointer; font: inherit; }
    button:focus-visible { outline: 2px solid var(--foco); outline-offset: 3px; }
    .guia {
      border: var(--grosor-pixel) solid var(--tinta);
      box-shadow: 0 var(--grosor-pixel) 0 var(--tinta);
      padding: 7px 12px;
      color: var(--papel);
      background: var(--guinda);
    }
    .guia:hover:not(:disabled) { color: var(--tinta); background: var(--mostaza); }
    .guia:active:not(:disabled) { transform: translateY(1px); box-shadow: 0 1px 0 var(--tinta); }
    .guia:disabled { opacity: .65; cursor: wait; }
    .cerrar {
      position: absolute;
      top: 8px;
      right: 8px;
      width: 32px;
      height: 32px;
      border: 2px solid var(--tinta);
      background: var(--papel);
      color: var(--guinda);
      font-size: 20px;
    }
    .cerrar:hover { background: var(--papel-tostado); }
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
