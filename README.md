# Tabinet Man

Estoy desarrollando Tabinet Man, una extensión para Brave en Windows. La hice para abrir el video de la pestaña activa en una ventana flotante de Picture-in-Picture (PiP) y seguir viéndolo mientras trabajo en Visual Studio Code.

Empecé este proyecto en la primera semana de One Week, One Project.

## PiP con el icono o el atajo

Agregué un atajo y la opción de cerrar la ventana flotante con el mismo icono que la abre. Para abrirla, debe haber un solo video en reproducción en la pestaña. Probé este flujo con un video local y con YouTube. Si quieres minimizar Brave, abre PiP primero para que el flotante siga visible.

1. En `brave://extensions`, activa el **Modo de desarrollador**, elige **Cargar descomprimida** y selecciona la carpeta del repositorio. Fija Tabinet Man en la barra desde el menú de extensiones.
2. Si vas a abrir la prueba como archivo local, entra en **Detalles** de Tabinet Man y habilita el acceso a URL de archivo. Después, presiona **Ctrl + O** y abre `pruebas\video.html` desde la carpeta del repositorio. Reproduce el [video de muestra](pruebas/videoPrueba.mp4). El clip dura unos siete segundos, no tiene audio y se repite en bucle. También puedes elegir otro archivo de video local.
3. Pulsa el icono de Tabinet Man o **Ctrl + Mayús + Y** con Brave en primer plano. Cambia a Visual Studio Code y comprueba que el video sigue visible y en reproducción.
4. Vuelve a la pestaña del video y usa otra vez el icono o el atajo para cerrar la ventana flotante.

Repite el flujo con un video de YouTube. Si hay un problema, el icono muestra `!` en esa pestaña. Pasa el cursor por el icono para leer el motivo. Una acción exitosa quita el aviso.

Puedes cambiar el atajo en `brave://extensions/shortcuts`. Si después de actualizar la extensión aparece **Sin configurar**, asígnale allí la combinación.

Para probar por HTTP, ejecuta `python -m http.server 8000 --bind 127.0.0.1 --directory pruebas` desde la raíz del repositorio y abre [la página de prueba en el servidor local](http://127.0.0.1:8000/video.html).

## PiP automático en Brave (opcional)

Para la v0.4 documenté cómo configurar el PiP automático que probé con YouTube en Brave 1.100.62 para Windows.

1. Abre `brave://flags`, habilita `browser-initiated-automatic-picture-in-picture` y `auto-picture-in-picture-on-window-occluded`, y reinicia Brave.
2. Reproduce un video de YouTube con sonido y cambia de pestaña. Cuando Brave pida permiso de **Imagen en imagen automática**, elige si quieres permitirlo esta vez o en todas las visitas.
3. Vuelve al video y cambia a Visual Studio Code con su ventana maximizada, de modo que cubra Brave por completo. El flotante se abre y vuelve a la pestaña al regresar a Brave.

Al probar los dos ajustes por separado, comprobé que el primero bastaba al cambiar de pestaña y que el segundo también hacía falta para abrir PiP al cubrir Brave. [Documentación de PiP automático](https://developer.chrome.com/blog/automatic-picture-in-picture-initiated-by-the-browser)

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

Me falta comprobar el PiP automático en otros sitios de video y evaluar cómo abrirlo al minimizar Brave. El disparador actual cubre el cambio de pestaña y el caso en que otra ventana cubre por completo el navegador.
