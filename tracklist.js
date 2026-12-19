import { CONFIG } from "./config.js";
import { $, cargarJSON, el } from "./utils.js";

const MAX_HISTORIAL = 6;
let ultima = "";

export function setTrack(artista, titulo) {
  const clave = artista + "|" + titulo;
  if (!titulo || clave === ultima) return;
  ultima = clave;
  $("track-titulo").textContent = titulo;
  $("track-detalle").textContent = artista;
  const hist = $("historial");
  hist.prepend(el("li", {}, artista + " — " + titulo));
  while (hist.children.length > MAX_HISTORIAL) hist.lastChild.remove();
}

async function consultar() {
  const datos = await cargarJSON(CONFIG.NOWPLAYING_URL);
  if (!datos) return;
  const cancion = datos.now_playing?.song ?? datos;           // AzuraCast o formato simple
  setTrack(cancion.artist || "", cancion.title || "");
}

export async function iniciarTracklist() {
  // Pistas de ejemplo/manuales mientras no haya servidor de streaming
  const datos = await cargarJSON("data/pistas.json");
  if (datos?.pistas?.length) {
    [...datos.pistas].reverse().forEach(p => setTrack(p.artista, p.titulo));
  }
  if (CONFIG.NOWPLAYING_URL) {
    consultar();
    setInterval(consultar, CONFIG.POLL_MS);
  }
}
