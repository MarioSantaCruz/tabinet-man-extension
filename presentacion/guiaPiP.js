/* SPDX-FileCopyrightText: 2026 Mario Santacruz
 * SPDX-License-Identifier: GPL-3.0-only
 */
(() => {
  'use strict';

  const hayExtension = typeof chrome !== 'undefined' && !!chrome.runtime?.id;

  async function pintarAtajos() {
    const estado = document.querySelector('[data-atajos-estado]');
    const lista = document.querySelector('[data-atajos-lista]');
    if (!hayExtension || !chrome.commands?.getAll) {
      estado.textContent = 'Abre la guía desde Tabinet Man para consultar los atajos asignados.';
      return;
    }

    try {
      const comandos = await chrome.commands.getAll();
      const declarados = chrome.runtime.getManifest().commands ?? {};
      for (const [id, config] of Object.entries(declarados)) {
        const comando = comandos.find((c) => c.name === id);
        const item = document.createElement('li');
        const nombre = document.createElement('span');
        nombre.textContent = id === '_execute_action'
          ? 'Abrir o cerrar Picture-in-Picture'
          : config.description || id;
        const teclas = document.createElement('kbd');
        teclas.textContent = comando?.shortcut || 'Sin asignar';
        item.append(nombre, teclas);
        lista.append(item);
      }
      if (lista.children.length) {
        estado.hidden = true;
        lista.hidden = false;
      } else {
        estado.textContent = 'No hay atajos declarados.';
      }
    } catch {
      estado.textContent = 'No se han podido leer los atajos. Puedes consultarlos en los ajustes del navegador.';
    }
  }

  document.querySelectorAll('[data-abrir]').forEach((control) => {
    control.addEventListener('click', async (evento) => {
      evento.preventDefault();
      const url = control.dataset.abrir || control.getAttribute('href');
      const estadoAcceso = control.closest('li, section').querySelector('[data-estado-acceso]');
      if (hayExtension && chrome.tabs?.create) {
        try {
          await chrome.tabs.create({ url });
          estadoAcceso.textContent = '';
          return;
        } catch {
          // Algunas versiones bloquean la apertura de páginas internas.
        }
      }
      try {
        await navigator.clipboard.writeText(url);
        estadoAcceso.textContent = `Dirección copiada: ${url}`;
      } catch {
        estadoAcceso.textContent = `Dirección para pegar en el navegador: ${url}`;
      }
    });
  });

  pintarAtajos();
})();
