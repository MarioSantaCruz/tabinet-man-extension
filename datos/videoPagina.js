function obtenerVideos() {
  return Array.from(document.querySelectorAll("video"));
}

function obtenerAreaVisible(video) {
  if (video.checkVisibility?.({ opacityProperty: true, visibilityProperty: true }) === false) {
    return 0;
  }

  const { left, top, right, bottom } = video.getBoundingClientRect();
  const ancho = Math.max(0, Math.min(right, window.innerWidth) - Math.max(left, 0));
  const alto = Math.max(0, Math.min(bottom, window.innerHeight) - Math.max(top, 0));
  return ancho * alto;
}

function hayVentanaFlotante() {
  return Boolean(document.pictureInPictureElement);
}

async function paginaSinFocoConPiP() {
  if (document.hidden || !hayVentanaFlotante()) return false;
  // Firefox puede dar el foco al flotante en el primer fotograma
  if (document.hasFocus()) await new Promise((resolver) => setTimeout(resolver, 60));
  return !document.hidden && hayVentanaFlotante() && !document.hasFocus();
}

function permiteAbrirPiP(video) {
  return document.pictureInPictureEnabled === true && typeof video.requestPictureInPicture === "function";
}

function abrirVentanaFlotante(video) {
  return video.requestPictureInPicture();
}

function cerrarVentanaFlotante() {
  return document.exitPictureInPicture();
}
