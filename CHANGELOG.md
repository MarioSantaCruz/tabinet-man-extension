# Historial de cambios

## v1.0.1

- Aclaré el nombre de la extensión en los siete idiomas para indicar que abre videos en una ventana de imagen en imagen (PiP).

## v1.0

- Aclaré en la guía, la ayuda de acceso y la web cuándo basta el acceso temporal a la pestaña y qué significa permitir PiP automático en todas las visitas a un sitio.
- Corregí la ayuda de Chrome, Brave y Edge para que confirme la apertura de los ajustes aunque la ventana quede en segundo plano.
- Añadí un ajuste para que la ventana del video recupere los atajos cuando Firefox enfoca el flotante al abrirlo. La opción **Minimizar con PiP** mantiene su comportamiento.
- Añadí el atajo **Cerrar PiP** para volver al video de la pestaña sin abrir el flotante por accidente. El atajo de apertura también permite cerrarlo mientras se muestra la guía.
- Añadí un aviso compacto para cuando Firefox pide confirmación al abrir el flotante. Se puede confirmar con un clic o con **Enter** si el botón tiene el foco, y cancelar con **Esc**.
- Incorporé español, inglés, italiano, francés, portugués de Brasil, alemán y ruso mediante los catálogos de WebExtensions. La interfaz sigue el idioma del navegador y utiliza el inglés como alternativa.
- Apliqué las traducciones a la descripción, los atajos, los avisos, el menú y la guía de uso. El menú se actualiza al iniciar el navegador.
- Mejoré la guía para identificar los atajos sin asignar y actualizar su estado al volver de los ajustes del navegador, sin cambiar las combinaciones del usuario.
- Comprimí la demostración animada de la guía de Brave manteniendo su resolución, duración y fotogramas.
- Actualicé la web y la documentación para incluir los siete idiomas y los enlaces oficiales de instalación de Chrome, Brave, Edge y Firefox.
- Establecí los requisitos mínimos en Chromium 123 y Firefox 153 para las API que utiliza la extensión.
- Añadí el empaquetado de distribución específico para Chrome y Firefox desde el mismo código fuente, incluyendo únicamente los recursos de la extensión y los avisos de licencia.
- Mejoré la visibilidad de la web con títulos y descripciones en los siete idiomas, enlaces canónicos y de idioma, datos estructurados, vistas previas al compartir y un mapa del sitio.
- Precisé la documentación sobre la apertura automática, la disponibilidad en tiendas, la compatibilidad y la política de privacidad en los siete idiomas.
- Ajusté los enlaces de la documentación para usar solo referencias públicas, protegí la navegación desde la web y evité que los avisos de error registren detalles de las páginas.

## v0.8

- Publiqué la extensión en [Chrome Web Store](https://chromewebstore.google.com/detail/tabinet-man/alofaibekbpehfmdopbgbfngjblnpddl) y [Mozilla Add-ons](https://addons.mozilla.org/addon/tabinet-man/).
- Adapté el manifiesto para la instalación temporal en Firefox y corregí la acción del icono para abrir o cerrar PiP sin minimizar.
- La guía muestra los atajos de Brave, Chrome, Edge o Firefox según el navegador y el aviso inicial usa el marco pixel art de la guía.
- Añadí una ayuda de acceso al sitio para los casos en que el navegador rechaza el permiso de la pestaña.
- Cambié a **Ctrl + Mayús + 7** el atajo sugerido para abrir el flotante y minimizar el navegador.
- Añadí un aviso cuando Picture-in-Picture no está disponible en la pestaña.
- Documenté la compatibilidad en Windows y añadí la web con la política de privacidad y los créditos de la demo.
- Incorporé los avisos de licencia y documenté la autoría del video de prueba y del GIF de la guía.

## v0.7

Rediseñé la guía y la mesa de pruebas. Añadí la demostración animada de los ajustes de Brave, una lista de atajos asignados y la carga de videos por URL o desde archivos locales. Actualicé los iconos y la ilustración del modo manual.

## v0.6

Añadí **Minimizar con PiP** al menú del icono y dejé la guía disponible desde **Opciones**.

## v0.5

Añadí soporte para videos pausados, selección del reproductor visible, un atajo para minimizar con PiP y un aviso para abrir la guía.

## v0.4

Documenté cómo configurar el PiP automático experimental de Brave.

## v0.3

Añadí el atajo para abrir y cerrar el flotante y las primeras pruebas automatizadas del flujo de PiP.

## v0.2

Añadí avisos para los casos en los que la pestaña no tiene un video listo o el navegador rechaza la operación.

## v0.1

Implementé la primera versión del control de Picture-in-Picture desde el icono de la extensión.
