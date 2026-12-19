import { $, cargarJSON, el } from "./utils.js";

async function renderLista(idContenedor, ruta, textoVacio) {
  const cont = $(idContenedor);
  const datos = await cargarJSON(ruta);
  const items = datos?.items ?? [];
  if (!items.length) {
    cont.replaceChildren(el("p", { className: "vacio" }, textoVacio));
    return;
  }
  cont.replaceChildren(...items.map(i => {
    const fila = el("div", { className: "fila" });
    fila.append(el("span", { className: "hora" }, i.fecha || ""));
    const titulo = i.enlace ? el("a", { href: i.enlace, rel: "noopener" }) : el("span");
    titulo.append(el("strong", {}, i.titulo));
    fila.append(titulo, el("span", {}, i.texto || ""));
    return fila;
  }));
}

export function iniciarContenido() {
  renderLista("latest-list", "data/latest.json", "Acá van los últimos shows, selecciones y novedades. Todavía no hay entradas publicadas.");
  renderLista("events-list", "data/events.json", "Fiestas, ciclos en vivo y transmisiones desde otros espacios. Cuando haya fechas, aparecen acá.");
}
