/* SPDX-FileCopyrightText: 2026 Mario Santacruz
 * SPDX-License-Identifier: GPL-3.0-only
 */
async function gestionarPiP({ conservarAbierto }) {
  const ventanaAbierta = hayVentanaFlotante();
  try {
    if (ventanaAbierta) {
      if (!conservarAbierto) {
        await cerrarVentanaFlotante();
      }
      return { estado: "correcto" };
    }

    const videos = obtenerVideos();
    if (videos.length === 0) {
      return { estado: "sinVideo" };
    }

    const videosDisponibles = videos.filter(
      (video) => !video.ended && video.readyState >= HTMLMediaElement.HAVE_METADATA,
    );
    if (videosDisponibles.length === 0) {
      return { estado: "videoNoDisponible" };
    }

    const videosEnReproduccion = videosDisponibles.filter((video) => !video.paused);
    const candidatos = videosEnReproduccion.length > 0 ? videosEnReproduccion : videosDisponibles;
    let [videoElegido] = candidatos;
    if (candidatos.length > 1) {
      const [principal, siguiente] = candidatos
        .map((video) => ({ video, area: obtenerAreaVisible(video) }))
        .sort((primero, segundo) => segundo.area - primero.area);

      if (principal.area === 0 || principal.area < 2 * siguiente.area) {
        return { estado: "variosVideos" };
      }
      videoElegido = principal.video;
    }

    if (!permiteAbrirPiP(videoElegido)) {
      return { estado: "pipNoDisponible" };
    }

    await abrirVentanaFlotante(videoElegido);
    return { estado: "correcto", abrioVentana: true };
  } catch (error) {
    return {
      estado: ventanaAbierta ? "errorCierrePiP" : "errorPiP",
      detalle: error.message,
    };
  }
}
