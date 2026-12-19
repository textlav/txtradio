import { CONFIG } from "./config.js";
import { $, pad, cargarJSON, el } from "./utils.js";

let grilla = [];

function ahoraBA() {
  const partes = new Intl.DateTimeFormat("en-GB", {
    timeZone: CONFIG.TIMEZONE, hour: "2-digit", minute: "2-digit", weekday: "short", hour12: false
  }).formatToParts(new Date());
  const g = t => partes.find(x => x.type === t).value;
  return { h: parseInt(g("hour"), 10) % 24, m: parseInt(g("minute"), 10), dia: g("weekday") };
}

function slotsDelDia(dia) {
  return grilla
    .filter(s => !s.dias || s.dias.includes(dia))
    .sort((a, b) => a.hora - b.hora);
}

export function estadoActual() {
  const t = ahoraBA();
  const slots = slotsDelDia(t.dia);
  let i = 0;
  slots.forEach((s, k) => { if (s.hora <= t.h) i = k; });
  return { t, slots, actual: slots[i], siguiente: slots[i + 1] || slots[0] };
}

function renderGrilla() {
  const { slots, actual } = estadoActual();
  const cont = $("grilla");
  cont.replaceChildren(...slots.map(s => {
    const fila = el("div", { className: "fila" + (s === actual ? " activa" : "") });
    fila.append(el("span", { className: "hora" }, pad(s.hora) + ":00"), el("strong", {}, s.nombre), el("span", {}, s.detalle || ""));
    return fila;
  }));
}

function actualizar() {
  const { t, actual, siguiente } = estadoActual();
  $("reloj").textContent = pad(t.h) + ":" + pad(t.m);
  $("h-show").textContent = actual.nombre;
  $("h-desc").textContent = actual.descripcion;
  $("p-show").textContent = actual.nombre;
  $("p-next").textContent = "A continuación: " + siguiente.nombre + ", " + pad(siguiente.hora) + ":00";
  renderGrilla();
}

export async function iniciarGrilla() {
  const datos = await cargarJSON("data/grilla.json");
  if (!datos) return;
  grilla = datos.programas;
  actualizar();
  setInterval(actualizar, 30000);
}
