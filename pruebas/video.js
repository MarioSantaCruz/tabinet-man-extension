(() => {
  "use strict";

  const video = document.querySelector("[data-video]");
  const vacio = document.querySelector("[data-vacio]");
  const zona = document.querySelector("[data-zona-arrastre]");
  const mensaje = document.querySelector("[data-mensaje]");
  const formUrl = document.querySelector("[data-formulario-url]");
  const inputUrl = document.querySelector("#url");
  const inputArchivo = document.querySelector("#archivo");
  const estadoArchivo = document.querySelector("#archivo-estado");
  const sinArchivo = estadoArchivo.textContent;
  const urlMuestra = video.getAttribute("src");

  const ESTADOS_CARGA = ["Sin información", "Metadatos", "Actual", "Futuro", "Listo"];
  let urlPrevia = null;

  const dato = (nombre) => document.querySelector(`[data-d-${nombre}]`);

  function formatear(segundos) {
    if (!Number.isFinite(segundos)) return "-";
    const minutos = Math.floor(segundos / 60);
    const segundosRestantes = Math.floor(segundos % 60);
    return `${minutos}:${String(segundosRestantes).padStart(2, "0")}`;
  }

  function anunciar(texto) {
    mensaje.textContent = texto;
  }

  function pintarDiagnostico() {
    dato("pip-soporte").textContent = document.pictureInPictureEnabled
      ? "Disponible"
      : "No disponible";
    dato("estado").textContent = `${video.readyState} - ${ESTADOS_CARGA[video.readyState] ?? "-"}`;
    dato("dimensiones").textContent = video.videoWidth
      ? `${video.videoWidth}×${video.videoHeight}`
      : "-";
    dato("duracion").textContent = formatear(video.duration);
    dato("posicion").textContent = formatear(video.currentTime);
    dato("reproduciendo").textContent = video.paused ? "No" : "Sí";
    dato("pip").textContent = document.pictureInPictureElement === video ? "Sí" : "No";
    dato("error").textContent = video.error
      ? `Código ${video.error.code}${video.error.message ? ` - ${video.error.message}` : ""}`
      : "-";
  }

  function cambiarFuente(url, objeto = null) {
    const anterior = urlPrevia;
    urlPrevia = objeto;
    vacio.hidden = true;
    video.src = url;
    video.load();
    if (anterior) URL.revokeObjectURL(anterior);
    if (!objeto) {
      inputArchivo.value = "";
      estadoArchivo.textContent = sinArchivo;
    }
  }

  function cargarArchivo(archivo) {
    if (!archivo || (archivo.type && !archivo.type.startsWith("video/"))) {
      anunciar("El archivo elegido no es un video.");
      return false;
    }
    const nuevaUrl = URL.createObjectURL(archivo);
    cambiarFuente(nuevaUrl, nuevaUrl);
    estadoArchivo.textContent = archivo.name;
    anunciar("");
    return true;
  }

  inputArchivo.addEventListener("change", () => {
    const archivo = inputArchivo.files?.[0];
    if (archivo && !cargarArchivo(archivo)) inputArchivo.value = "";
  });

  formUrl.addEventListener("submit", (evento) => {
    evento.preventDefault();
    const url = inputUrl.value.trim();
    if (!url) {
      anunciar("Escribe la URL de un video.");
      return;
    }
    let direccion;
    try {
      direccion = new URL(url);
      if (!["http:", "https:"].includes(direccion.protocol)) throw new Error();
    } catch {
      anunciar("Usa una URL directa HTTP o HTTPS.");
      return;
    }
    cambiarFuente(direccion.href);
    anunciar("Cargando la URL indicada…");
  });

  ["dragenter", "dragover"].forEach((tipo) => {
    zona.addEventListener(tipo, (evento) => {
      evento.preventDefault();
      zona.classList.add("jugador--suelto");
    });
  });
  ["dragleave", "drop"].forEach((tipo) => {
    zona.addEventListener(tipo, (evento) => {
      evento.preventDefault();
      zona.classList.remove("jugador--suelto");
    });
  });
  zona.addEventListener("drop", (evento) => {
    const archivo = evento.dataTransfer?.files[0];
    if (archivo && cargarArchivo(archivo)) inputArchivo.value = "";
  });

  async function alternarPiP() {
    try {
      if (document.pictureInPictureElement === video) {
        await document.exitPictureInPicture();
        return;
      }
      if (!document.pictureInPictureEnabled || typeof video.requestPictureInPicture !== "function") {
        anunciar("Este navegador no permite Picture-in-Picture en esta página.");
        return;
      }
      if (video.readyState < HTMLMediaElement.HAVE_METADATA) {
        anunciar("Espera a que el video cargue.");
        return;
      }
      await video.requestPictureInPicture();
    } catch (error) {
      anunciar(`No se ha podido abrir PiP: ${error.message}`);
    }
  }

  async function salirDePiP() {
    try {
      if (document.pictureInPictureElement) {
        await document.exitPictureInPicture();
      } else {
        anunciar("No hay ninguna ventana PiP activa.");
      }
    } catch (error) {
      anunciar(`No se ha podido salir de PiP: ${error.message}`);
    }
  }

  document.querySelector("[data-pip]").addEventListener("click", alternarPiP);
  document.querySelector("[data-pip-salir]").addEventListener("click", salirDePiP);

  document.querySelector("[data-muestra]").addEventListener("click", () => {
    inputUrl.value = "";
    cambiarFuente(urlMuestra);
    anunciar("Video de muestra restaurado.");
  });

  [
    "loadedmetadata", "loadeddata", "canplay", "canplaythrough", "timeupdate", "play", "pause", "ended",
    "emptied", "error", "enterpictureinpicture", "leavepictureinpicture"
  ].forEach((tipo) => video.addEventListener(tipo, pintarDiagnostico));

  video.addEventListener("loadeddata", () => {
    vacio.hidden = true;
  });
  video.addEventListener("error", () => {
    vacio.hidden = false;
    anunciar("No se pudo reproducir el video. Comprueba el archivo, la URL o el formato.");
  });

  pintarDiagnostico();
})();
