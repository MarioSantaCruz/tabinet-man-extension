# Tabinet Man

Hice Tabinet Man para seguir viendo un video de Brave mientras trabajo en Visual Studio Code. La extensión abre el video de la pestaña activa en una ventana flotante de Picture-in-Picture (PiP) que permanece visible cuando cambio de aplicación en Windows.

Empecé este proyecto en la primera semana de One Week, One Project.

## Instalar en Windows

Envié Tabinet Man v0.8 a Chrome Web Store y Google tiene pendiente la revisión. Mientras tanto, puedes instalar la extensión manualmente desde este repositorio.

### Chrome, Brave y Microsoft Edge

1. Clona este repositorio o, en GitHub, pulsa **Code**, elige **Download ZIP** y descomprime el archivo.
2. Abre la página de extensiones de tu navegador y activa el **Modo de desarrollador**.
3. Pulsa **Cargar descomprimida** o **Cargar desempaquetado** y selecciona la carpeta que contiene `manifest.json`.

| Navegador | Extensiones | Atajos |
| --- | --- | --- |
| Brave | `brave://extensions` | `brave://extensions/shortcuts` |
| Chrome | `chrome://extensions` | `chrome://extensions/shortcuts` |
| Microsoft Edge | `edge://extensions` | `edge://extensions/shortcuts` |

En la v0.8 comprobé el PiP manual en Windows. En Chrome abrí y cerré el flotante con el atajo y comprobé que sigue abierto al minimizar. En Edge lo abrí y cerré desde el icono con el video en pausa. En Brave abrí el flotante desde el icono con un video de YouTube, cambié de pestaña y lo cerré al volver. La guía recoge las pruebas anteriores del PiP automático en Brave.

Si ya tienes Tabinet Man cargado desde esa carpeta, pulsa **Volver a cargar** en su ficha después de actualizar los archivos.

### Firefox

Probé la apertura del flotante desde el icono y el acceso a la guía en Firefox 162 con una instalación temporal.

1. Abre `about:debugging#/runtime/this-firefox` y pulsa **Cargar complemento temporal**.
2. Selecciona el `manifest.json` de este repositorio o el ZIP de la extensión.
3. Abre un video y pulsa el icono de Tabinet Man. Si Firefox solicita acceso al sitio, concédelo desde el menú de extensiones.

Para modificar los atajos, abre `about:addons` y elige **Administrar atajos de extensiones** en el menú del engranaje. La instalación temporal dura hasta que reinicies Firefox. La distribución firmada sigue pendiente.

## Usar el flotante

1. Abre un video en YouTube y espera a que cargue.
2. Abre el menú de **Extensiones** del navegador y pulsa **Tabinet Man**. Puedes fijar su icono en la barra para acceder con un clic.
3. Cambia a Visual Studio Code u otra aplicación. El video sigue visible en el flotante. Para cerrarlo, vuelve a la pestaña y pulsa Tabinet Man otra vez.

Los atajos sugeridos en Windows son **Ctrl + Mayús + Y** para abrir o cerrar el flotante y **Ctrl + Mayús + 7** para abrirlo y minimizar la ventana. También puedes minimizar desde el menú contextual del icono. Si un atajo está ocupado o sigues viendo la combinación de una versión anterior, consulta o cambia la asignación desde **Opciones** o desde la página de atajos de tu navegador.

El modo manual busca videos HTML5 (`<video>`) en el documento principal de la pestaña. Los reproductores dentro de un `iframe` quedan fuera de ese alcance.

### Acceso al sitio

Si el navegador indica que Tabinet Man necesita acceso al sitio, verás un aviso con los pasos para revisarlo. Vuelve a la pestaña del video, abre el menú **Extensiones** y concede el acceso si el navegador lo ofrece. Después, pulsa otra vez el icono de Tabinet Man.

En Chrome, Edge y Brave, el botón **Abrir ajustes de extensiones** intenta abrir el administrador en una pestaña nueva. Si el navegador bloquea la apertura, el aviso muestra la dirección. En Firefox, pulsa **Copiar about:addons**, abre una pestaña nueva y pega la dirección. Firefox reserva la apertura del administrador de complementos al usuario.

## Cambios de la v0.8

- Probé el PiP manual en Firefox mediante una instalación temporal. El clic en el icono solo alterna el flotante y la minimización tiene su propia acción.
- La guía muestra los atajos del navegador detectado y el aviso inicial usa el marco pixel art de la guía. El atajo sugerido para minimizar con el flotante es **Ctrl + Mayús + 7**.
- Añadí un aviso para las pestañas en las que Picture-in-Picture no está disponible.
- Añadí una ayuda de acceso al sitio cuando el navegador rechaza el permiso de la pestaña.
- Preparé la [web del proyecto](docs/index.html) y la [política de privacidad](docs/privacidad.html). La guía conserva el GIF con la configuración de Brave y la mesa de pruebas incluye el video que grabé de mi perrito.
- Documenté las licencias del código y los textos, la autoría de las grabaciones y los créditos de los recursos externos.

Consulta el [historial de cambios](CHANGELOG.md) para ver las versiones anteriores.

## Cambios de la v0.7

Reorganicé la guía de PiP para explicar el uso manual, las opciones automáticas, los atajos y los problemas frecuentes. Documenté cómo buscar los ajustes de Brave, habilitarlos y reiniciar el navegador.

Al abrir la guía desde **Opciones** en el menú de Tabinet Man, puedes consultar los atajos que tienes asignados y abrir su configuración. Añadí un enlace a `brave://flags` en el primer paso del modo automático. Si abres la guía como página web o archivo local, puedes copiar la dirección y pegarla en Brave.

Amplié la mesa de pruebas para que puedas arrastrar un archivo al reproductor o cargar un video desde una URL directa. Añadí controles de PiP nativo y un panel que muestra el estado de carga, la reproducción y los errores del video.

El nombre y la identidad visual se inspiran en *Cabinet Man*, del álbum *Spirit Phone* de Lemon Demon. Renové los iconos de la extensión y dibujé la [ilustración del modo manual](recursos/iconos/TabTab.png). Unifiqué la cabecera, el pie de página y los estilos base de la guía y la mesa de pruebas. Usé una paleta crema, guinda y mostaza, marcos con esquinas escalonadas e iconos decorativos que se muestran cuando hay espacio. También adapté los colores del aviso inicial.

Incluí la tipografía [Departure Mono](https://departuremono.com/), de Helena Zhang, en formato WOFF2 bajo la [SIL Open Font License 1.1](recursos/fuentes/departure-mono/LICENSE).

## Cambios de la v0.6

- **Minimizar con el ratón.** Haz clic derecho en el icono de Tabinet Man y elige **Minimizar con PiP**. El flotante se abre antes de minimizar Brave.
- **Guía disponible desde el icono.** Haz clic derecho en Tabinet Man y elige **Opciones** para volver a abrir la guía.

## Cambios de la v0.5

- **Videos en pausa.** Puedes abrir PiP con un video cargado aunque esté pausado.
- **Varios videos en una pestaña.** Tabinet Man prioriza los videos en reproducción. Si hay varios candidatos, elige el de mayor área visible cuando ocupa al menos el doble que el siguiente. Si aparece el aviso de varios videos, deja en reproducción solo el que quieres abrir o deja un solo reproductor visible.
- **Minimizar con PiP.** **Ctrl + Mayús + U** abre o conserva el flotante y minimiza Brave si la pestaña del video sigue activa en esa ventana.
- **Avisos y guía.** El icono muestra `i` si hace falta un video listo o si hay que elegir uno, y `!` si falla una operación. Pasa el cursor por el icono para leer el mensaje. La primera vez que abres el flotante con el icono o con **Ctrl + Mayús + Y**, el aviso **Ver cómo activarlo** ofrece acceso a la guía de PiP automático.

## PiP automático al cambiar de pestaña o ventana en Brave

Este modo usa una función experimental de Brave. Puedes usar el modo manual desde la instalación y configurar el automático cuando quieras. Probé el flujo con YouTube en Brave 1.101.63 para Windows al cambiar de pestaña y al pasar a otra aplicación que cubría Brave por completo.

1. En `brave://flags`, busca `picture in picture` y selecciona **Enabled** en estos dos ajustes.

   - **Auto picture in picture on window occluded** (`auto-picture-in-picture-on-window-occluded`) permite que el modo automático se active también cuando otra ventana cubre Brave por completo.
   - **Browser initiated automatic picture in picture** (`browser-initiated-automatic-picture-in-picture`) permite abrir PiP automáticamente al cambiar de pestaña. Si el menú dice **Default (Disabled)**, cámbialo a **Enabled**.

   Pulsa **Reiniciar** después de activar ambos ajustes. [Ver el GIF de configuración](recursos/tabinet-man-activar-pip-brave.gif).

2. Después de reiniciar, reproduce un video de YouTube con sonido y cambia de pestaña. Si aparece el aviso de **Imagen en imagen automática**, elige **Permitir esta vez** para probarlo o **Permitir en todas las visitas**.
3. Vuelve a la pestaña del video y cambia a una ventana que cubra Brave por completo, como Visual Studio Code maximizado. El video pasa al flotante y vuelve a la pestaña cuando regresas a Brave.

Si minimizas Brave con el botón de Windows mientras el flotante está cerrado, el video puede quedarse en su pestaña. Para abrirlo antes de minimizar, usa **Minimizar con PiP** en el menú del icono o pulsa el atajo que tengas asignado.

[Referencia de Chrome sobre PiP automático al cambiar de pestaña](https://developer.chrome.com/blog/automatic-picture-in-picture-initiated-by-the-browser)

## Desarrollo y pruebas locales

Para probar la extensión en una página abierta como archivo local, habilita **Permitir el acceso a URL de archivo** en los detalles de Tabinet Man. Abre `pruebas/video.html` en Brave y usa el [video de muestra que grabé de mi perrito](pruebas/videoPrueba.mp4) o elige otro archivo.

Para probar por HTTP, inicia el servidor desde la raíz del repositorio para que se carguen los estilos y los recursos de ambas páginas.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Después, abre [la mesa de pruebas en el servidor local](http://127.0.0.1:8000/pruebas/video.html).

Para probar Tabinet Man, usa su icono, menú o atajos. Comprueba que puedes abrir PiP con el video en reproducción y en pausa, mantenerlo visible al cambiar de ventana y cerrarlo desde la pestaña del video. Los botones **Alternar PiP nativo** y **Salir de PiP** sirven para probar la función del navegador desde la página.

## Capas de la extensión

Organicé el código en tres capas.

| Capa | Responsabilidad |
| --- | --- |
| [`presentacion/`](presentacion) | Atiende el icono y los atajos, muestra los avisos y la guía, y minimiza el navegador cuando corresponde. |
| [`negocio/`](negocio) | Elige el video y decide si abre, conserva o cierra el flotante. |
| [`datos/`](datos) | Obtiene los reproductores HTML5, calcula su área visible y llama a la API de PiP. |

La extensión usa `activeTab` y `scripting` para ejecutar el control de PiP en la pestaña que el usuario eligió. Usa `storage` para recordar si ya mostró el aviso inicial y `contextMenus` para añadir **Minimizar con PiP** al menú del icono.

## Pruebas automatizadas

Las pruebas cubren la selección de video, la apertura y el cierre de PiP, los clics simultáneos, la opción de minimizar y la ayuda cuando el navegador rechaza el acceso a la pestaña. También comprueban el manifiesto, los recursos locales, los atajos, la detección del navegador en la guía y los avisos. Para ejecutarlas, uso Node.js 18 o posterior desde la raíz del repositorio.

```sh
node --test
```

## Licencias

© 2026 Mario Santa Cruz.

| Componente | Licencia |
| --- | --- |
| JavaScript, CSS y estructura funcional de HTML, manifiesto, scripts y pruebas | [GPL-3.0-only](LICENSE) |
| Textos originales del README, la guía, la documentación y el sitio | [CC BY-SA 4.0](LICENSES/CC-BY-SA-4.0.txt) |
| Logotipo, TabTab, iconos e ilustraciones originales de marca | [Derechos reservados](BRANDING.md) |
| Departure Mono | [SIL OFL 1.1](recursos/fuentes/departure-mono/LICENSE) |
| Video de prueba y grabación de la guía | [Grabaciones de Mario Santa Cruz](THIRD_PARTY_NOTICES.md#grabaciones-del-proyecto) |

Consulta los [créditos de terceros](THIRD_PARTY_NOTICES.md) y la [guía para contribuir](CONTRIBUTING.md).

La edición oficial es gratuita. Puedo habilitar donaciones voluntarias o acordar una licencia alternativa cuando tenga los derechos necesarios.

## Código fuente de cada versión

La [etiqueta `v0.8`](https://github.com/MarioSantaCruz/tabinet-man-extension/tree/v0.8) identifica el código fuente del paquete enviado a Chrome Web Store. El ZIP de distribución debe incluir el código de la extensión en su forma editable y los avisos de licencia.

## GitHub Pages

La [web de Tabinet Man](https://mariosantacruz.github.io/tabinet-man-extension/) se publica en GitHub Pages desde la carpeta [`docs/`](docs/) de la rama `main`. Incluye los pasos de instalación, la política de privacidad y los [créditos de la demo](THIRD_PARTY_NOTICES.md#demo-de-funcionamiento). También puedes [ver la demo de Tabinet Man en YouTube](https://youtu.be/oWOAwWoRKxc).
