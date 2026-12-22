const catalogos = {
  es: require("../_locales/es/messages.json"),
  en: require("../_locales/en/messages.json"),
  it: require("../_locales/it/messages.json"),
  fr: require("../_locales/fr/messages.json"),
  pt_br: require("../_locales/pt_BR/messages.json"),
  de: require("../_locales/de/messages.json"),
  ru: require("../_locales/ru/messages.json"),
};

function simularI18n(idioma) {
  const normalizado = idioma.toLowerCase().replaceAll("-", "_");
  const catalogo = catalogos[normalizado] ?? catalogos[normalizado.split("_")[0]] ?? catalogos.en;
  return {
    getMessage(clave, sustituciones = []) {
      const entrada = catalogo[clave] ?? catalogos.en[clave];
      if (!entrada) return "";
      const valores = Array.isArray(sustituciones) ? sustituciones : [sustituciones];
      return entrada.message.replace(/\$([a-z_]+)\$/gi, (_, nombre) => {
        const posicion = entrada.placeholders[nombre.toLowerCase()].content.slice(1);
        return valores[Number(posicion) - 1] ?? "";
      });
    },
  };
}

module.exports = { simularI18n };
