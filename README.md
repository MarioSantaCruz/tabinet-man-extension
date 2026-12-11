# Tabinet Man

Tabinet Man es una extensión para Brave en Windows que abre el video de la pestaña activa en una ventana flotante de Picture-in-Picture (PiP). Puedes seguir viéndolo mientras trabajas en Visual Studio Code o en otra aplicación.

Empecé este proyecto en la primera semana de One Week, One Project.

## Instalar en Brave

1. Clona este repositorio o, en GitHub, pulsa **Code → Download ZIP** y descomprime el archivo.
2. En Brave, abre `brave://extensions` y activa el **Modo de desarrollador**.
3. Pulsa **Cargar descomprimida** y selecciona la carpeta que contiene `manifest.json`.

Si ya tienes Tabinet Man cargado desde esa carpeta, pulsa **Volver a cargar** en su ficha de `brave://extensions` después de actualizar los archivos.

## Usar el flotante

1. Abre un video en YouTube y espera a que cargue.
2. Abre el menú de **Extensiones** de Brave y pulsa **Tabinet Man**. Puedes fijar su icono en la barra para acceder con un clic.
3. Cambia a Visual Studio Code u otra aplicación. El video sigue visible en el flotante. Para cerrarlo, vuelve a la pestaña y pulsa Tabinet Man otra vez.

También puedes usar **Ctrl + Mayús + Y** para abrir o cerrar el flotante.

El modo manual busca videos HTML5 (`<video>`) en el documento principal de la pestaña. Los reproductores dentro de un `iframe` quedan fuera de ese alcance.

## Qué cambia en la v0.6

- **Minimizar con el ratón.** Haz clic derecho en el icono de Tabinet Man y elige **Minimizar con PiP**. El flotante se abre antes de minimizar Brave.
- **Guía disponible desde el icono.** Haz clic derecho en Tabinet Man y elige **Opciones** para volver a consultar los dos ajustes del modo automático y sus capturas.

## Qué cambia en la v0.5

- **Videos en pausa.** Puedes abrir PiP con un video cargado aunque esté pausado.
- **Varios videos en una pestaña.** Tabinet Man prioriza los videos en reproducción. Si hay varios candidatos, elige el de mayor área visible cuando ocupa al menos el doble que el siguiente. Si aparece el aviso de varios videos, deja en reproducción solo el que quieres abrir o deja un solo reproductor visible.
- **Minimizar con PiP.** **Ctrl + Mayús + U** abre o conserva el flotante y minimiza Brave si la pestaña del video sigue activa en esa ventana.
- **Avisos y guía.** El icono muestra `i` si hace falta un video listo o si hay que elegir uno, y `!` si falla una operación. Pasa el cursor por el icono para leer el mensaje. La primera vez que abres el flotante con el icono o con **Ctrl + Mayús + Y**, el aviso **Ver cómo activarlo** ofrece acceso a la guía de PiP automático.

Puedes cambiar los atajos en `brave://extensions/shortcuts`. Si alguno aparece como **Sin configurar**, asigna allí la combinación.

## PiP automático al cambiar de ventana (opcional)

Este modo usa una función experimental de Brave. Puedes usar el modo manual desde la instalación y configurar el automático cuando quieras. Probé el flujo con YouTube en Brave 1.101.63 para Windows al cambiar de pestaña y al pasar a otra aplicación que cubría Brave por completo.

1. En `brave://flags`, busca estos dos ajustes y selecciona **Enabled** en ambos menús.

   - **Browser initiated automatic picture in picture** (`browser-initiated-automatic-picture-in-picture`) permite abrir PiP automáticamente al cambiar de pestaña. Si el menú dice **Default (Disabled)**, cámbialo a **Enabled**.

     ![Primer ajuste de PiP automático con la opción Enabled resaltada](recursos/habilitar-pip-automatico.webp)

   - **Auto picture in picture on window occluded** (`auto-picture-in-picture-on-window-occluded`) permite que el modo automático se active también cuando otra ventana cubre Brave por completo.

     ![Ajuste para activar PiP cuando otra ventana cubre Brave, con Enabled resaltado](recursos/habilitar.png)

   Pulsa **Reiniciar** después de activar ambos ajustes.

2. Después de reiniciar, reproduce un video de YouTube con sonido y cambia de pestaña. Si aparece el aviso de **Imagen en imagen automática**, elige **Permitir esta vez** para probarlo o **Permitir en todas las visitas**.
3. Vuelve a la pestaña del video y cambia a una ventana que cubra Brave por completo, como Visual Studio Code maximizado. El video pasa al flotante y vuelve a la pestaña cuando regresas a Brave.

Si minimizas Brave con el botón de Windows mientras el flotante está cerrado, el video permanece en su pestaña. Para que el flotante aparezca antes de minimizar, usa **Minimizar con PiP** en el menú del icono o pulsa **Ctrl + Mayús + U**.

[Referencia de Chrome sobre PiP automático al cambiar de pestaña](https://developer.chrome.com/blog/automatic-picture-in-picture-initiated-by-the-browser)

## Desarrollo y pruebas locales

Para probar con un archivo local, habilita **Permitir el acceso a URL de archivo** en los detalles de la extensión. Desde la carpeta del repositorio, abre `pruebas/video.html` en Brave y usa el [video de muestra](pruebas/videoPrueba.mp4) o elige otro archivo. Comprueba que PiP se abre con el video en reproducción y en pausa, que sigue visible al cambiar de ventana y que puedes cerrarlo desde la pestaña del video.

Para probar por HTTP, ejecuta `python -m http.server 8000 --bind 127.0.0.1 --directory pruebas` desde la raíz del repositorio y abre [la página de prueba en el servidor local](http://127.0.0.1:8000/video.html).

## Capas de la extensión

Organicé el código en tres capas.

| Capa | Responsabilidad |
| --- | --- |
| [`presentacion/`](presentacion) | Atiende el icono y los atajos, muestra los avisos y la guía, y minimiza Brave cuando corresponde. |
| [`negocio/`](negocio) | Elige el video y decide si abre, conserva o cierra el flotante. |
| [`datos/`](datos) | Obtiene los reproductores HTML5, calcula su área visible y llama a la API de PiP. |

La extensión usa `activeTab` y `scripting` para ejecutar el control de PiP en la pestaña que el usuario eligió. Usa `storage` para recordar si ya mostró el aviso inicial y `contextMenus` para añadir **Minimizar con PiP** al menú del icono.

## Pruebas automatizadas

Las pruebas simulan el navegador y cubren la selección de video, la apertura con el video pausado, el cierre, los avisos, los clics simultáneos y las acciones para minimizar. Desde la raíz del repositorio, ejecútalas con Node.js 18 o posterior.

```sh
node --test pruebas/flujosPiP.test.js
```
