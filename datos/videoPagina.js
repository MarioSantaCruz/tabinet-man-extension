/* SPDX-FileCopyrightText: 2026 Mario Santacruz
 * SPDX-License-Identifier: GPL-3.0-only
 */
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

function permiteAbrirPiP(video) {
  return document.pictureInPictureEnabled === true && typeof video.requestPictureInPicture === "function";
}

function abrirVentanaFlotante(video) {
  return video.requestPictureInPicture();
}

function cerrarVentanaFlotante() {
  return document.exitPictureInPicture();
}
