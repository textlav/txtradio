import { CONFIG } from "./config.js";
import { $ } from "./utils.js";

const PLAY = "M7 4l13 8-13 8z";
const PAUSE = "M6 4h4v16H6zM14 4h4v16h-4z";

export function iniciarPlayer() {
  const audio = $("audio"), btn = $("play"), ico = $("ico"), aviso = $("track-detalle");

  const icono = reproduciendo => {
    ico.setAttribute("d", reproduciendo ? PAUSE : PLAY);
    btn.setAttribute("aria-label", reproduciendo ? "Pausar" : "Reproducir");
  };

  btn.addEventListener("click", () => {
    if (!CONFIG.STREAM_URL) {
      aviso.textContent = "El stream todavía no está configurado (STREAM_URL en js/config.js).";
      return;
    }
    if (audio.paused) {
      if (!audio.src) audio.src = CONFIG.STREAM_URL;
      audio.play().catch(() => { aviso.textContent = "No se pudo reproducir la señal."; });
    } else {
      audio.pause();
      audio.removeAttribute("src");
      audio.load();
    }
  });

  audio.addEventListener("play", () => icono(true));
  audio.addEventListener("pause", () => icono(false));
  $("vol").addEventListener("input", e => { audio.volume = e.target.value; });
}
