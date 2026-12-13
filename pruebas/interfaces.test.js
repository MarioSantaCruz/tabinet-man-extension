/* SPDX-FileCopyrightText: 2026 Mario Santacruz
 * SPDX-License-Identifier: GPL-3.0-only
 */
const assert = require('node:assert/strict');
const { readFileSync, existsSync } = require('node:fs');
const { join, dirname, resolve } = require('node:path');
const { test } = require('node:test');
const vm = require('node:vm');

const raiz = join(__dirname, '..');
const leer = (ruta) => readFileSync(join(raiz, ruta), 'utf8');

function elemento() {
  return {
    children: [], eventos: {}, textContent: '', hidden: false, disabled: false,
    setAttribute() {},
    append(...hijos) { this.children.push(...hijos); },
    addEventListener(tipo, funcion) { this.eventos[tipo] = funcion; },
    remove() { this.eliminado = true; },
    attachShadow(opciones) { this.modo = opciones.mode; this.sombra = elemento(); return this.sombra; },
  };
}

function aviso({ hayPiP = true, oculta = false, respuesta = true } = {}) {
  const video = elemento();
  const raizDocumento = elemento();
  const mensajes = [];
  const resultado = vm.runInNewContext(leer('presentacion/avisoPiP.js'), {
    document: {
      pictureInPictureElement: hayPiP ? video : null,
      hidden: oculta,
      createElement: elemento,
      documentElement: raizDocumento,
    },
    CSSStyleSheet: class { replaceSync() {} },
    chrome: { runtime: { async sendMessage(mensaje) {
      mensajes.push(mensaje.tipo);
      return respuesta;
    } } },
  });
  return { resultado, video, raizDocumento, mensajes };
}

test('las páginas tienen recursos locales existentes y scripts externos', () => {
  for (const ruta of ['presentacion/guiaPiP.html', 'pruebas/video.html']) {
    const html = leer(ruta);
    for (const [, referencia] of html.matchAll(/\b(?:href|src)="([^"#]+)"/g)) {
      if (/^[a-z]+:/i.test(referencia)) continue;
      assert.ok(existsSync(resolve(raiz, dirname(ruta), referencia)), referencia);
    }
    assert.doesNotMatch(html, /<style\b|<script\s*>/i);
  }
});

test('la guía y la mesa de pruebas comparten cabecera, pie y hoja de estilos base', () => {
  function elementosComunes(ruta) {
    const html = leer(ruta);
    const cabecera = html.match(/<header\b[\s\S]*?<\/header>/)?.[0];
    const pie = html.match(/<footer\b[\s\S]*?<\/footer>/)?.[0];
    const hojaBase = html.match(/href="([^"]*\btabinet\.css)"/)?.[1];
    assert.ok(cabecera && pie && hojaBase, ruta);
    return {
      cabecera: cabecera.replace(/<h1>[^<]+<\/h1>/, '<h1></h1>').replace(/\s+/g, ' '),
      pie: pie.replace(/\s+/g, ' '),
      hojaBase: resolve(raiz, dirname(ruta), hojaBase),
    };
  }

  assert.deepEqual(elementosComunes('presentacion/guiaPiP.html'), elementosComunes('pruebas/video.html'));
});

test('el aviso no se inyecta sin PiP o con el documento oculto', () => {
  for (const opciones of [{ hayPiP: false }, { oculta: true }]) {
    const escenario = aviso(opciones);
    assert.equal(escenario.resultado, false);
    assert.equal(escenario.raizDocumento.children.length, 0);
  }
});

test('el aviso real devuelve true, conserva Shadow DOM cerrado y se retira al salir de PiP', () => {
  const escenario = aviso();
  assert.equal(escenario.resultado, true);
  const [host] = escenario.raizDocumento.children;
  assert.equal(host.modo, 'closed');
  escenario.video.eventos.leavepictureinpicture();
  assert.equal(host.eliminado, true);
});

test('la guía ofrece los dos atajos, incluido _execute_action sin descripción', async () => {
  const estado = elemento();
  const lista = elemento();
  const manifiesto = JSON.parse(leer('manifest.json'));
  vm.runInNewContext(leer('presentacion/guiaPiP.js'), {
    document: {
      querySelector: (selector) => selector === '[data-atajos-estado]' ? estado : lista,
      querySelectorAll: () => [],
      createElement: elemento,
    },
    chrome: {
      runtime: { id: 'prueba', getManifest: () => manifiesto },
      commands: { getAll: async () => [{ name: '_execute_action', shortcut: 'Ctrl+Shift+Y' }] },
    },
  });
  await new Promise(setImmediate);
  assert.equal(lista.children.length, 2);
  assert.equal(lista.children[0].children[1].textContent, 'Ctrl+Shift+Y');
  assert.equal(lista.children[1].children[1].textContent, 'Sin asignar');
});

async function pulsarGuia(escenario, isTrusted) {
  const [host] = escenario.raizDocumento.children;
  const [contenido] = host.sombra.children;
  const [, texto, boton] = contenido.children;
  await boton.eventos.click({ isTrusted });
  return { host, texto, boton };
}

test('el aviso ignora clics sintéticos y abre la guía mediante el mensaje original', async () => {
  const escenario = aviso();
  await pulsarGuia(escenario, false);
  assert.deepEqual(escenario.mensajes, []);
  const { host } = await pulsarGuia(escenario, true);
  assert.deepEqual(escenario.mensajes, ['abrirGuiaPiP']);
  assert.equal(host.eliminado, true);
});

test('si abrir la guía falla, el aviso permite volver a intentarlo', async () => {
  const escenario = aviso({ respuesta: false });
  const { host, texto, boton } = await pulsarGuia(escenario, true);
  assert.equal(host.eliminado, undefined);
  assert.match(texto.textContent, /No se pudo abrir/);
  assert.equal(boton.disabled, false);
});
