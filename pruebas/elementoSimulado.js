function elemento() {
  return {
    children: [], eventos: {}, textContent: "", hidden: false, disabled: false,
    setAttribute(nombre, valor) { this[nombre] = valor; },
    append(...hijos) { this.children.push(...hijos); },
    replaceChildren(...hijos) { this.children = hijos; },
    addEventListener(tipo, funcion, opciones) {
      this.eventos[tipo] = funcion;
      opciones?.signal?.addEventListener("abort", () => { delete this.eventos[tipo]; }, { once: true });
    },
    remove() { this.eliminado = true; },
    attachShadow(opciones) { this.modo = opciones.mode; this.sombra = elemento(); return this.sombra; },
  };
}

module.exports = { elemento };
