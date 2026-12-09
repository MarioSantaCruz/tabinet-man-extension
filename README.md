# Tabinet Man

Tabinet Man es un proyecto de extensión para Brave en Windows. Su objetivo es abrir el video que ya se está reproduciendo en la pestaña activa en una ventana flotante de Picture-in-Picture (PiP), para seguir viéndolo mientras trabajo en Visual Studio Code.

El proyecto nació como parte de la primera semana de One Week, One Project.

## Primera versión

La v0.1 comienza con un caso de prueba sencillo: una página abierta en Brave con un solo video en reproducción.

1. Reproducir el video en Brave.
2. Pulsar el icono de Tabinet Man y comprobar que el video se abre en una ventana flotante.
3. Cambiar a Visual Studio Code y comprobar que el video sigue visible.

Después de validar ese flujo, queda por definir cómo elegir el video en páginas con varios reproductores y qué mensajes mostrar si la pestaña no tiene un video o si falla la apertura de PiP.

## Estado del proyecto

La extensión está en preparación. La primera prueba se hará en una página sencilla con un video HTML5. Después se ampliará a YouTube y se añadirán los pasos de instalación y una demostración breve.

La apertura automática al cambiar de pestaña o de aplicación, o al minimizar Brave, queda para una etapa posterior. Las preferencias por sitio se evaluarán según el resultado de esas pruebas.
