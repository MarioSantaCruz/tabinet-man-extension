if (location.protocol === "file:" || ["localhost", "127.0.0.1", "[::1]"].includes(location.hostname)) {
  const estilosLocales = document.createElement("link");
  estilosLocales.rel = "stylesheet";
  estilosLocales.href = "recursos/iconos/navegadores/local.css";
  document.head.append(estilosLocales);
}
