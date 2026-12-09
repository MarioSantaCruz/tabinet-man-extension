# Tabinet Man

Estoy desarrollando Tabinet Man, una extensión para Brave en Windows. La hice para abrir el video de la pestaña activa en una ventana flotante de Picture-in-Picture (PiP) y seguir viéndolo mientras trabajo en Visual Studio Code.

Empecé este proyecto en la primera semana de One Week, One Project.

## Versión 0.3

Agregué un atajo y la opción de cerrar la ventana flotante con el mismo icono que la abre. Para abrirla, debe haber un solo video en reproducción en la pestaña. Si hay un problema, el icono indica qué ocurrió.

Probé el flujo manual con un video local y con YouTube. Comprobé que la ventana flotante seguía visible al pasar a Visual Studio Code.

## Cómo probar en Brave

1. En `brave://extensions`, activa el **Modo de desarrollador**, elige **Cargar descomprimida** y selecciona la carpeta del repositorio. Fija Tabinet Man en la barra desde el menú de extensiones.
2. En Brave, presiona **Ctrl + O** y abre `pruebas\video.html` desde la carpeta del repositorio. Reproduce el [video de muestra](pruebas/videoPrueba.mp4). El clip dura unos siete segundos, no tiene audio y se repite en bucle. También puedes elegir otro archivo de video local.
3. Pulsa el icono de Tabinet Man o **Ctrl + Mayús + Y** con Brave en primer plano. Cambia a Visual Studio Code y comprueba que el video sigue visible y en reproducción.
4. Vuelve a la pestaña del video y usa otra vez el icono o el atajo para cerrar la ventana flotante.

Repite el flujo con un video de YouTube. Si hay un problema, el icono muestra `!` en esa pestaña. Pasa el cursor por el icono para leer el motivo. Una acción exitosa quita el aviso.

Puedes cambiar el atajo en `brave://extensions/shortcuts`. Si después de actualizar la extensión aparece **Sin configurar**, asígnale allí la combinación.

Para probar por HTTP, ejecuta `python -m http.server 8000 --bind 127.0.0.1` desde la raíz del repositorio y abre [la página de prueba en el servidor local](http://127.0.0.1:8000/pruebas/video.html).

## Capas de la extensión

Organicé el código en tres capas.

| Capa | Responsabilidad |
| --- | --- |
| Presentación | Recibe la acción del icono o del atajo, ejecuta los scripts en la pestaña activa y muestra los avisos. |
| Negocio | Cierra el PiP de la pestaña si está abierto. Para abrirlo, requiere exactamente un video en reproducción. |
| Datos | Lee los reproductores HTML5 y usa la API de PiP para consultar, abrir y cerrar la ventana. |

## Pruebas automatizadas

Agregué diez pruebas que simulan el navegador y comprueban la apertura, el cierre, los avisos y los clics simultáneos. Para ejecutarlas, usa `node --test pruebas/flujosPiP.test.js` desde la raíz del repositorio con Node.js 18 o posterior.

## Qué me falta

Probé el PiP automático por separado con la demo de Media Session, en un perfil temporal de Brave 1.100.62. Activé `auto-picture-in-picture-on-window-occluded` y `browser-initiated-automatic-picture-in-picture` y habilité el permiso para el sitio de la demo. El flotante se abrió al cambiar de pestaña y al cubrir Brave con Visual Studio Code maximizado. Al minimizar Brave, no se abrió. [Demo de Media Session](https://googlechrome.github.io/samples/media-session/video.html)

Me falta repetir esa prueba con YouTube, identificar qué ajustes son necesarios y decidir cómo ofrecer la apertura automática en Tabinet Man. La v0.3 se activa con el icono o el atajo. [Documentación de PiP automático](https://developer.chrome.com/blog/automatic-picture-in-picture-initiated-by-the-browser)
