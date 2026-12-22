"use strict";

// Conservar el texto en español al abrir la página fuera de la extensión
function mensaje(clave, alternativa, sustitucion) {
  if (typeof chrome === "undefined" || !chrome.i18n) return alternativa;
  const texto = sustitucion === undefined
    ? chrome.i18n.getMessage(clave)
    : chrome.i18n.getMessage(clave, sustitucion);
  return texto || alternativa;
}

function localizarPagina() {
  document.documentElement.lang = mensaje("idioma", document.documentElement.lang);
  for (const elemento of document.querySelectorAll("[data-i18n]")) {
    elemento.textContent = mensaje(elemento.dataset.i18n, elemento.textContent);
  }
  for (const atributo of ["alt", "aria-label"]) {
    const dato = "data-i18n-" + atributo;
    for (const elemento of document.querySelectorAll("[" + dato + "]")) {
      elemento.setAttribute(atributo, mensaje(elemento.getAttribute(dato), elemento.getAttribute(atributo)));
    }
  }
}

localizarPagina();
