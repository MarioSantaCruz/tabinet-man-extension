(async function activarPiP() {
  const videosEnReproduccion = obtenerVideos().filter(
    (video) => !video.paused && !video.ended,
  );

  if (videosEnReproduccion.length !== 1) {
    return;
  }

  try {
    await abrirVentanaFlotante(videosEnReproduccion[0]);
  } catch (error) {
    return error.message;
  }
})();
