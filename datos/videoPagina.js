function obtenerVideos() {
  return Array.from(document.querySelectorAll("video"));
}

function hayVentanaFlotante() {
  return Boolean(document.pictureInPictureElement);
}

function abrirVentanaFlotante(video) {
  return video.requestPictureInPicture();
}

function cerrarVentanaFlotante() {
  return document.exitPictureInPicture();
}
