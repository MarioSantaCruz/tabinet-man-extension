# Tabinet Man

[English](README.en.md) · [Italiano](README.it.md) · [Français](README.fr.md) · [Português (Brasil)](README.pt-br.md) · [Deutsch](README.de.md) · [Русский](README.ru.md) · [Web del proyecto](https://mariosantacruz.github.io/tabinet-man-extension/) · [Demo](https://youtu.be/oWOAwWoRKxc)

Hice Tabinet Man para seguir viendo videos mientras programo en Visual Studio Code. Puedes usarlo para ver un tutorial, una clase o un directo en una ventana flotante de imagen en imagen (PiP) mientras trabajas, estudias o juegas.

Tabinet Man forma parte de **One Week, One Project**. Completé las metas iniciales y amplié el alcance hasta publicar la extensión en Chrome Web Store y Mozilla Add-ons.

La versión 1.0 es la edición de lanzamiento global de Tabinet Man. Amplié el soporte a siete idiomas y mejoré los atajos, la guía integrada y los avisos. También adapté la web, la documentación y la política de privacidad a esos idiomas. La extensión sigue siendo gratuita y no recopila ni envía datos a servidores.

## Cierre de la primera semana

Cumplí las cuatro metas del [README inicial](https://github.com/MarioSantaCruz/tabinet-man-extension/blob/3431bb9fad774bb4288436187646426a736556b0/README.md):

- Probar PiP con un video y un botón en la mesa de pruebas.
- Abrir el flotante desde el icono y mantenerlo visible al cambiar de aplicación.
- Probarlo en YouTube y en una página con video HTML5.
- Documentar su instalación y publicar una demo.

Además, publiqué la extensión en las dos tiendas, diseñé su identidad visual e incorporé una web y una guía propia.

## Compatibilidad e instalación

Tabinet Man está pensado para navegadores de escritorio en Windows. La v1.0 requiere Chromium 123 o posterior para Chrome, Brave y Edge, o Firefox 153 o posterior.

| Navegador | Instalación |
| --- | --- |
| Google Chrome | [Chrome Web Store](https://chromewebstore.google.com/detail/tabinet-man/alofaibekbpehfmdopbgbfngjblnpddl) |
| Brave | [Chrome Web Store](https://chromewebstore.google.com/detail/tabinet-man/alofaibekbpehfmdopbgbfngjblnpddl) |
| Microsoft Edge | [Chrome Web Store](https://chromewebstore.google.com/detail/tabinet-man/alofaibekbpehfmdopbgbfngjblnpddl) |
| Mozilla Firefox (153 o posterior) | [Mozilla Add-ons](https://addons.mozilla.org/addon/tabinet-man/) |

Abre el enlace desde tu navegador y añade Tabinet Man. En Edge, permite las extensiones de otras tiendas si el navegador lo solicita.

Esta guía describe la v1.0 del repositorio. Las tiendas ofrecen la versión aprobada más reciente, que puede ser anterior. La v1.0 sigue el idioma de la interfaz del navegador. La interfaz está disponible en español, inglés, italiano, francés, portugués de Brasil, alemán y ruso. Si el idioma del navegador no es compatible, Tabinet Man utiliza el inglés.

## Funciones

- Abrir y cerrar el flotante desde el icono con un video cargado, incluso en pausa.
- Mantener el video visible al cambiar de pestaña o aplicación.
- Priorizar los videos en reproducción y elegir el de mayor área visible cuando sea inequívoco. Si no se puede elegir uno, el icono muestra un aviso.
- Abrir PiP y minimizar el navegador mediante un atajo o el menú del icono.
- Consultar la guía integrada y los atajos asignados. La guía incluye los pasos del modo automático experimental para Brave.

## Uso

**No necesitas dar acceso a todos los sitios.** Tabinet Man usa acceso temporal a la pestaña del video. Si el navegador pide permiso, permite el acceso a ese sitio y vuelve a pulsar el icono.

1. Abre un video compatible y espera a que cargue. Puede estar en pausa.
2. Pulsa **Tabinet Man** en la barra de extensiones. Si Firefox pide confirmación, pulsa el botón del aviso o usa **Enter** si el botón tiene el foco. Pulsa **Esc** para cancelar.
3. Cambia de pestaña o de aplicación. Para cerrar el flotante, vuelve a la pestaña del video y pulsa el icono otra vez.

Los atajos sugeridos en Windows son:

| Acción | Atajo |
| --- | --- |
| Abrir o cerrar PiP | Ctrl + Mayús + Y |
| Minimizar con PiP | Ctrl + Mayús + 7 |
| Cerrar PiP | Ctrl + Mayús + 8 |

Usa los atajos en la pestaña del video. **Cerrar PiP** deja el video en la página y no vuelve a abrir el flotante si repites el atajo.

Para consultar los atajos asignados, abre la guía desde el aviso inicial o desde las opciones de Tabinet Man en el administrador de extensiones.

Los atajos son sugerencias, no asignaciones garantizadas. Si otra extensión o el propio navegador ya utiliza una combinación, consulta los atajos asignados en la guía y elige una combinación libre en los ajustes. El icono y la opción **Minimizar con PiP** del menú siguen funcionando sin atajos.

El modo manual funciona con videos HTML5 compatibles con PiP en el documento principal. Si el reproductor está dentro de un iframe, abre el video en su sitio de origen.

### PiP automático en Brave

Este modo es opcional y depende de Brave y del sitio. Tabinet Man no cambia los ajustes del navegador. Si Brave pregunta por el PiP automático, elige **Permitir en todas las visitas** para recordar tu elección en ese sitio o **Permitir esta vez** para probarlo. El icono y los atajos funcionan sin ese permiso.

Si tu versión de Brave incluye los ajustes experimentales, puedes seguir el [GIF de configuración](recursos/tabinet-man-activar-pip-brave.gif).

1. En `brave://flags`, busca `picture in picture` y selecciona **Enabled** en `auto-picture-in-picture-on-window-occluded` y `browser-initiated-automatic-picture-in-picture`. Reinicia el navegador.
2. Reproduce un video con sonido, cambia de pestaña y responde al aviso de Brave si aparece.
3. Vuelve a la pestaña del video y cambia a otra ventana que cubra Brave por completo.

Si los ajustes ya no aparecen o si al minimizar con el botón de Windows no se abre el flotante, usa el modo manual o **Minimizar con PiP**.

## Desarrollo y pruebas locales

Clona el repositorio o descarga su ZIP desde GitHub y descomprímelo.

- **Chrome, Brave y Edge:** abre el administrador de extensiones, habilita el modo de desarrollador y carga la carpeta que contiene `manifest.json`.
- **Firefox:** abre `about:debugging#/runtime/this-firefox`, pulsa **Cargar complemento temporal** y selecciona `manifest.json`. La instalación temporal dura hasta que reinicies Firefox.

| Navegador | Extensiones | Atajos |
| --- | --- | --- |
| Chrome | `chrome://extensions` | `chrome://extensions/shortcuts` |
| Brave | `brave://extensions` | `brave://extensions/shortcuts` |
| Edge | `edge://extensions` | `edge://extensions/shortcuts` |
| Firefox | `about:addons` | Administrar atajos de extensiones |

La [mesa de pruebas](pruebas/video.html) permite probar videos locales o por URL. Para abrirla por HTTP desde la raíz del repositorio:

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Abre [la mesa de pruebas](http://127.0.0.1:8000/pruebas/video.html). La mesa de pruebas está en español. Si la abres directamente como archivo, revisa el permiso de acceso a archivos locales en los detalles de la extensión. En Firefox 153 o posterior, este permiso también se concede por separado.

Para ejecutar las pruebas automatizadas de PiP, permisos, avisos, atajos, recursos e idiomas, usa Node.js 18 o posterior:

```sh
node --test
```

Para preparar los ZIP específicos de las dos tiendas desde el mismo código fuente, usa Python 3. El script incluye solo el código, los recursos de la extensión y sus avisos de licencia:

```sh
python distribucion/empaquetar.py ../tabinet-man-paquetes
```

## Arquitectura

Organicé el código en tres capas:

| Capa | Responsabilidad |
| --- | --- |
| [`presentacion/`](presentacion) | Atiende el icono, los atajos, los avisos, la guía y la minimización. |
| [`negocio/`](negocio) | Selecciona el video y decide si abre, conserva o cierra el flotante. |
| [`datos/`](datos) | Obtiene los videos de la página e invoca la API de PiP. |

Los mensajes de la interfaz están en [`_locales/`](_locales), mediante el sistema de internacionalización de WebExtensions. Para añadir otro idioma, se debe crear su catálogo con las mismas claves.

## Privacidad

Tabinet Man usa `activeTab` y `scripting` para controlar el PiP de la pestaña elegida por el usuario, `storage` para recordar si mostró el aviso inicial y `contextMenus` para el menú del icono. No recopila ni envía datos a servidores. Consulta la [política de privacidad](PRIVACIDAD.md).

## Historial

Consulta el [historial de cambios](CHANGELOG.md) y las [versiones etiquetadas](https://github.com/MarioSantaCruz/tabinet-man-extension/tags) del código fuente.

## Licencias

© 2026 Mario Santa Cruz.

| Componente | Licencia |
| --- | --- |
| JavaScript, CSS, estructura funcional de HTML, manifiesto, scripts y pruebas | [GPL-3.0-only](LICENSE) |
| Textos originales y traducciones | [CC BY-SA 4.0](LICENSES/CC-BY-SA-4.0.txt) |
| Logotipo, TabTab, iconos e ilustraciones originales de marca | [Derechos reservados](BRANDING.md) |
| Departure Mono | [SIL OFL 1.1](recursos/fuentes/departure-mono/LICENSE) |
| Video de prueba y grabación de la guía | [Grabaciones de Mario Santa Cruz](THIRD_PARTY_NOTICES.md#grabaciones-del-proyecto) |

Consulta los [créditos de terceros](THIRD_PARTY_NOTICES.md) y la [guía para contribuir](CONTRIBUTING.md). La edición oficial es gratuita.

La [web del proyecto](https://mariosantacruz.github.io/tabinet-man-extension/) se publica mediante GitHub Pages desde [`docs/`](docs). Incluye los enlaces de instalación, la política de privacidad y los créditos de la demo.
