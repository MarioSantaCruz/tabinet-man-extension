# Tabinet Man

Hice Tabinet Man para seguir viendo un video de Brave mientras trabajo en Visual Studio Code. La extensión abre el video de la pestaña activa en una ventana flotante de Picture-in-Picture (PiP) que permanece visible cuando cambio de aplicación en Windows.

Empecé este proyecto en la primera semana de One Week, One Project.

## Instalar en Brave

1. Clona este repositorio o, en GitHub, pulsa **Code**, elige **Download ZIP** y descomprime el archivo.
2. En Brave, abre `brave://extensions` y activa el **Modo de desarrollador**.
3. Pulsa **Cargar descomprimida** y selecciona la carpeta que contiene `manifest.json`.

Si ya tienes Tabinet Man cargado desde esa carpeta, pulsa **Volver a cargar** en su ficha de `brave://extensions` después de actualizar los archivos.

## Usar el flotante

1. Abre un video en YouTube y espera a que cargue.
2. Abre el menú de **Extensiones** de Brave y pulsa **Tabinet Man**. Puedes fijar su icono en la barra para acceder con un clic.
3. Cambia a Visual Studio Code u otra aplicación. El video sigue visible en el flotante. Para cerrarlo, vuelve a la pestaña y pulsa Tabinet Man otra vez.

También puedes usar **Ctrl + Mayús + Y** para abrir o cerrar el flotante.

El modo manual busca videos HTML5 (`<video>`) en el documento principal de la pestaña. Los reproductores dentro de un `iframe` quedan fuera de ese alcance.

## Guía y mesa de pruebas

Reorganicé la guía de PiP para explicar el uso manual, las opciones automáticas, los atajos y los problemas frecuentes. Sustituí las capturas de Brave por un GIF que muestra cómo buscar los ajustes, habilitarlos y reiniciar el navegador.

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

Puedes asignar o cambiar los atajos en `brave://extensions/shortcuts`.

## PiP automático al cambiar de pestaña o ventana

Este modo usa una función experimental de Brave. Puedes usar el modo manual desde la instalación y configurar el automático cuando quieras. Probé el flujo con YouTube en Brave 1.101.63 para Windows al cambiar de pestaña y al pasar a otra aplicación que cubría Brave por completo.

1. En `brave://flags`, busca `picture in picture` y selecciona **Enabled** en estos dos ajustes.

   - **Auto picture in picture on window occluded** (`auto-picture-in-picture-on-window-occluded`) permite que el modo automático se active también cuando otra ventana cubre Brave por completo.
   - **Browser initiated automatic picture in picture** (`browser-initiated-automatic-picture-in-picture`) permite abrir PiP automáticamente al cambiar de pestaña. Si el menú dice **Default (Disabled)**, cámbialo a **Enabled**.

   Pulsa **Reiniciar** después de activar ambos ajustes.

   ![Cómo buscar los ajustes de PiP en Brave, elegir Enabled en ambos y pulsar Reiniciar](recursos/tabinet-man-activar-pip-brave.gif)

2. Después de reiniciar, reproduce un video de YouTube con sonido y cambia de pestaña. Si aparece el aviso de **Imagen en imagen automática**, elige **Permitir esta vez** para probarlo o **Permitir en todas las visitas**.
3. Vuelve a la pestaña del video y cambia a una ventana que cubra Brave por completo, como Visual Studio Code maximizado. El video pasa al flotante y vuelve a la pestaña cuando regresas a Brave.

Si minimizas Brave con el botón de Windows mientras el flotante está cerrado, el video puede quedarse en su pestaña. Para abrirlo antes de minimizar, usa **Minimizar con PiP** en el menú del icono o pulsa **Ctrl + Mayús + U**.

[Referencia de Chrome sobre PiP automático al cambiar de pestaña](https://developer.chrome.com/blog/automatic-picture-in-picture-initiated-by-the-browser)

## Desarrollo y pruebas locales

Para probar la extensión en una página abierta como archivo local, habilita **Permitir el acceso a URL de archivo** en los detalles de Tabinet Man. Abre `pruebas/video.html` en Brave y usa el [video de muestra](pruebas/videoPrueba.mp4) o elige otro archivo.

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
| [`presentacion/`](presentacion) | Atiende el icono y los atajos, muestra los avisos y la guía, y minimiza Brave cuando corresponde. |
| [`negocio/`](negocio) | Elige el video y decide si abre, conserva o cierra el flotante. |
| [`datos/`](datos) | Obtiene los reproductores HTML5, calcula su área visible y llama a la API de PiP. |

La extensión usa `activeTab` y `scripting` para ejecutar el control de PiP en la pestaña que el usuario eligió. Usa `storage` para recordar si ya mostró el aviso inicial y `contextMenus` para añadir **Minimizar con PiP** al menú del icono.

## Pruebas automatizadas

Añadí pruebas para comprobar los recursos locales, la estructura compartida de las dos páginas, la lista de atajos y el aviso inicial. Las pruebas del flujo de PiP cubren la selección de video, la apertura y el cierre del flotante, los clics simultáneos y la opción de minimizar. Ejecútalas desde la raíz del repositorio con Node.js 18 o posterior.

```sh
node --test
```
