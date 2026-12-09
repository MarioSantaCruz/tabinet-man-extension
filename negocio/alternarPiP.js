(async function alternarPiP() {
  const ventanaAbierta = hayVentanaFlotante();
  try {
    if (ventanaAbierta) {
      await cerrarVentanaFlotante();
      return { estado: "correcto" };
    }

    const videos = obtenerVideos();
    if (videos.length === 0) {
      return { estado: "sinVideo" };
    }

    const videosEnReproduccion = videos.filter(
      (video) => !video.paused && !video.ended,
    );
    if (videosEnReproduccion.length === 0) {
      return { estado: "sinReproduccion" };
    }
    if (videosEnReproduccion.length > 1) {
      return { estado: "variosVideos" };
    }

    await abrirVentanaFlotante(videosEnReproduccion[0]);
    return { estado: "correcto" };
  } catch (error) {
    return {
      estado: ventanaAbierta ? "errorCierrePiP" : "errorPiP",
      detalle: error.message,
    };
  }
})();
