# Tabinet Man

Tabinet Man es un proyecto de extensión para Brave en Windows. Su objetivo es abrir el video que ya se está reproduciendo en la pestaña activa en una ventana flotante de Picture-in-Picture (PiP), para seguir viéndolo mientras trabajo en Visual Studio Code.

El proyecto nació como parte de la primera semana de One Week, One Project.

## Primera versión

La v0.1 comienza con un caso de prueba sencillo: una página abierta en Brave con un solo video en reproducción.

1. Reproducir el video en Brave.
2. Pulsar el icono de Tabinet Man y comprobar que el video se abre en una ventana flotante.
3. Cambiar a Visual Studio Code y comprobar que el video sigue visible.

Después de validar ese flujo, queda por definir cómo elegir el video en páginas con varios reproductores y qué mensajes mostrar si la pestaña no tiene un video o si falla la apertura de PiP.

## Cómo probar la v0.1 en Brave

1. En `brave://extensions`, activa el **Modo de desarrollador**, elige **Cargar descomprimida** y selecciona la carpeta del repositorio. Fija Tabinet Man en la barra desde el menú de extensiones.
2. En Brave, presiona **Ctrl + O** y abre `pruebas\video.html` desde la carpeta del repositorio. Reproduce el [video de muestra](pruebas/videoPrueba.mp4). El clip dura unos siete segundos, no tiene audio y se repite en bucle. También puedes elegir otro archivo de video local.
3. Pulsa el icono de Tabinet Man y cambia a Visual Studio Code. La prueba pasa si la ventana flotante sigue visible y el video continúa reproduciéndose.

Para probar por HTTP, ejecuta `python -m http.server 8000 --bind 127.0.0.1` desde la raíz del repositorio y abre [la página de prueba en el servidor local](http://127.0.0.1:8000/pruebas/video.html).

## Capas de la extensión

| Capa | Responsabilidad |
| --- | --- |
| Presentación | Recibe el clic del icono y ejecuta los scripts en la pestaña activa. |
| Negocio | Solicita la apertura de PiP cuando hay exactamente un video en reproducción. |
| Datos | Lee los reproductores HTML5 de la página y llama a la API de PiP del navegador. |

## Estado del proyecto

El flujo básico se verificó en Brave para Windows con el video de muestra. La ventana flotante siguió visible sobre Visual Studio Code. La siguiente prueba será con YouTube.

La apertura automática al cambiar de pestaña o de aplicación, o al minimizar Brave, queda para una etapa posterior. Las preferencias por sitio se evaluarán según el resultado de esas pruebas.
