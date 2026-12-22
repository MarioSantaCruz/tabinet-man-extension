(() => {
  "use strict";

  const hayExtension = typeof chrome !== "undefined" && !!chrome.runtime?.id;
  const navegadores = {
    brave: { nombre: "Brave", atajos: "brave://extensions/shortcuts" },
    chrome: { nombre: "Chrome", atajos: "chrome://extensions/shortcuts" },
    edge: { nombre: "Edge", atajos: "edge://extensions/shortcuts" },
    firefox: { nombre: "Firefox", atajos: "about:addons" },
  };
  let consultaAtajos = 0;

  async function adaptarGuia() {
    const id = await detectarNavegador();
    if (!id) return;

    const { nombre, atajos } = navegadores[id];
    document.querySelector("#t-automatico").textContent = mensaje("automaticoNavegador", `PiP automático en ${nombre}`, nombre);
    if (id === "brave") {
      document.querySelector("[data-automatico-general]").hidden = true;
      for (const elemento of document.querySelectorAll("[data-automatico-brave]")) {
        elemento.hidden = false;
      }
    }

    const enlace = document.querySelector("[data-atajos-enlace]");
    enlace.href = atajos;
    if (id === "firefox") {
      document.querySelector("[data-firefox]").hidden = false;
      enlace.textContent = mensaje("atajosFirefox", "Abrir extensiones en Firefox");
      document.querySelector("[data-atajos-pasos]").textContent =
        mensaje("pasosFirefox", " y, en el engranaje, elige «Administrar atajos de extensiones»");
    } else {
      enlace.textContent = mensaje("atajosNavegador", `Configurar atajos en ${nombre}`, nombre);
    }
    document.querySelector("[data-atajos-generales]").hidden = true;
    document.querySelector("[data-atajos-navegador]").hidden = false;
  }

  async function pintarAtajos() {
    const consulta = ++consultaAtajos;
    const estado = document.querySelector("[data-atajos-estado]");
    const lista = document.querySelector("[data-atajos-lista]");
    if (!hayExtension || !chrome.commands?.getAll) {
      estado.textContent = mensaje("atajosDesdeExtension", "Abre la guía desde Tabinet Man para consultar los atajos asignados.");
      return;
    }

    try {
      const comandos = await chrome.commands.getAll();
      if (consulta !== consultaAtajos) return;

      const declarados = chrome.runtime.getManifest().commands ?? {};
      const items = [];
      let faltanAtajos = false;
      const nombres = {
        _execute_action: mensaje("alternarPiP", "Abrir o cerrar Picture-in-Picture"),
        "minimizar-con-pip": mensaje("minimizarPiP", "Minimizar con PiP"),
        "cerrar-pip": mensaje("cerrarPiP", "Cerrar PiP"),
      };
      for (const [id, config] of Object.entries(declarados)) {
        const comando = comandos.find((asignado) => asignado.name === id);
        const item = document.createElement("li");
        const nombre = document.createElement("span");
        nombre.textContent = nombres[id] || config.description || id;
        const teclas = document.createElement("kbd");
        teclas.textContent = comando?.shortcut || mensaje("sinAsignar", "Sin asignar");
        if (!comando?.shortcut) faltanAtajos = true;
        item.append(nombre, teclas);
        items.push(item);
      }

      lista.replaceChildren(...items);
      lista.hidden = items.length === 0;
      estado.hidden = items.length > 0 && !faltanAtajos;
      estado.textContent = items.length === 0
        ? mensaje("sinAtajos", "No hay atajos declarados.")
        : faltanAtajos
          ? mensaje("atajosSinAsignar", "Hay atajos sin asignar. Puedes elegir combinaciones libres en los ajustes del navegador. El icono y su menú siguen disponibles.")
          : "";
    } catch {
      if (consulta !== consultaAtajos) return;
      lista.replaceChildren();
      lista.hidden = true;
      estado.hidden = false;
      estado.textContent = mensaje("errorAtajos", "No se han podido leer los atajos. Puedes consultarlos en los ajustes del navegador.");
    }
  }

  document.querySelectorAll("[data-abrir]").forEach((control) => {
    control.addEventListener("click", async (evento) => {
      evento.preventDefault();
      const url = control.dataset.abrir || control.getAttribute("href");
      const estadoAcceso = control.closest("li, section").querySelector("[data-estado-acceso]");
      if (hayExtension && chrome.tabs?.create) {
        try {
          await chrome.tabs.create({ url });
          estadoAcceso.textContent = "";
          return;
        } catch {
          // Algunos navegadores bloquean la apertura de páginas internas
        }
      }
      try {
        await navigator.clipboard.writeText(url);
        estadoAcceso.textContent = mensaje("direccionCopiada", `Dirección copiada: ${url}`, url);
      } catch {
        estadoAcceso.textContent = mensaje("direccionAlternativa", `Dirección para pegar en el navegador: ${url}`, url);
      }
    });
  });

  pintarAtajos();
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) pintarAtajos();
  });
  window.addEventListener("focus", pintarAtajos);
  adaptarGuia();
})();
