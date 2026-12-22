function crearAvisoPiP(tituloAviso, mensaje, accion) {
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
    .confirmacion {
      width: min(calc(34ch + 24px), calc(100vw - 32px - 2 * var(--grosor-pixel)));
      padding: 12px 12px 16px;
    }
    .confirmacion p { margin: 10px 0; }
    .confirmacion .guia {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-wrap: wrap;
      gap: 10px;
      max-width: 100%;
      padding: 5px 10px;
      overflow-wrap: anywhere;
    }
    .guia kbd {
      padding: 0 5px;
      border: 1px solid currentColor;
      border-bottom-width: 2px;
      font: inherit;
      font-size: 12px;
    }
    .guia:not(:focus) kbd { display: none; }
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
  contenido.setAttribute("aria-label", chrome.i18n.getMessage("avisoEtiqueta"));
  contenido.setAttribute("lang", chrome.i18n.getMessage("idioma"));
  const titulo = document.createElement("strong");
  titulo.textContent = tituloAviso;
  const texto = document.createElement("p");
  texto.setAttribute("role", "status");
  texto.textContent = mensaje;
  const boton = document.createElement("button");
  boton.type = "button";
  boton.className = "guia";
  boton.textContent = accion;
  const cerrar = document.createElement("button");
  cerrar.type = "button";
  cerrar.className = "cerrar";
  cerrar.setAttribute("aria-label", chrome.i18n.getMessage("avisoCerrar"));
  cerrar.textContent = "×";

  contenido.append(titulo, texto, boton, cerrar);
  sombra.append(contenido);
  document.documentElement.append(aviso);
  return { aviso, contenido, texto, boton, cerrar };
}

function mostrarConsejoPiP() {
  const videoFlotante = document.pictureInPictureElement;
  if (!videoFlotante || document.hidden) {
    return false;
  }

  const { aviso, texto, boton, cerrar } = crearAvisoPiP(
    chrome.i18n.getMessage("avisoTitulo"),
    chrome.i18n.getMessage("avisoTexto"),
    chrome.i18n.getMessage("avisoAbrir"),
  );
  boton.addEventListener("click", async (evento) => {
    if (!evento.isTrusted) {
      return;
    }

    boton.disabled = true;
    try {
      if (await chrome.runtime.sendMessage({ tipo: "abrirGuiaPiP" })) {
        aviso.remove();
        return;
      }
    } catch {
      // La extensión puede haberse recargado mientras se mostraba el aviso
    }
    texto.textContent = chrome.i18n.getMessage("avisoError");
    boton.disabled = false;
  });

  cerrar.addEventListener("click", () => aviso.remove());
  videoFlotante.addEventListener("leavepictureinpicture", () => aviso.remove(), { once: true });
  return true;
}

function pedirClicPiP(minimizar) {
  const cancelado = { estado: "cancelado" };
  if (document.hidden || document.pictureInPictureElement) return cancelado;

  const anterior = document.activeElement;
  const { aviso, contenido, texto, boton, cerrar } = crearAvisoPiP(
    "Tabinet Man",
    chrome.i18n.getMessage("clicEnPagina"),
    minimizar ? chrome.i18n.getMessage("minimizarPiP") : chrome.i18n.getMessage("abrirPiP"),
  );
  contenido.className = "confirmacion";
  texto.id = "mensaje";
  boton.setAttribute("aria-describedby", texto.id);
  const tecla = document.createElement("kbd");
  tecla.textContent = "Enter";
  tecla.setAttribute("aria-hidden", "true");
  boton.append(tecla);

  return new Promise((resolver) => {
    const control = new AbortController();
    const opciones = { signal: control.signal };
    const cancelar = () => terminar(cancelado);
    const limite = setTimeout(cancelar, 20000);

    function terminar(resultado) {
      clearTimeout(limite);
      control.abort();
      const devolverFoco = document.activeElement === aviso && !document.hidden;
      aviso.remove();
      if (devolverFoco && anterior?.isConnected) anterior.focus({ preventScroll: true });
      resolver(resultado);
    }

    // El botón nativo genera un clic de confianza al pulsar Enter
    boton.addEventListener("keydown", (evento) => {
      if (evento.key === "Enter" || evento.key === " ") evento.stopPropagation();
    }, opciones);
    boton.addEventListener("click", (evento) => {
      if (!evento.isTrusted) return;
      if (document.hidden || document.pictureInPictureElement) return cancelar();
      // Pedir PiP dentro del clic para conservar la activación del usuario
      terminar(gestionarPiP({ conservarAbierto: true }));
    }, opciones);
    cerrar.addEventListener("click", cancelar, opciones);
    window.addEventListener("pagehide", cancelar, opciones);
    document.addEventListener("visibilitychange", cancelar, opciones);
    document.addEventListener("enterpictureinpicture", cancelar, { ...opciones, capture: true });
    document.addEventListener("pointerdown", (evento) => {
      if (evento.isTrusted && evento.target !== aviso) cancelar();
    }, { ...opciones, capture: true });
    document.addEventListener("keydown", (evento) => {
      if (evento.key === "Escape") cancelar();
    }, opciones);
    if (!anterior?.isContentEditable && !anterior?.matches('input, textarea, select, [role="textbox"]')) {
      boton.focus({ preventScroll: true });
    }
  });
}
