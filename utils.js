export const $ = id => document.getElementById(id);
export const pad = n => String(n).padStart(2, "0");

export async function cargarJSON(ruta) {
  try {
    const r = await fetch(ruta, { cache: "no-cache" });
    if (!r.ok) throw new Error(r.status);
    return await r.json();
  } catch (e) {
    console.warn("No se pudo cargar", ruta, e);
    return null;
  }
}

export function el(tag, props = {}, texto = "") {
  const n = document.createElement(tag);
  Object.assign(n, props);
  if (texto) n.textContent = texto;
  return n;
}
