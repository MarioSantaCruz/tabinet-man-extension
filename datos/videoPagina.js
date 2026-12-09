function obtenerVideos() {
  return Array.from(document.querySelectorAll("video"));
}

async function abrirVentanaFlotante(video) {
  if (document.pictureInPictureElement !== video) {
    await video.requestPictureInPicture();
  }
}
