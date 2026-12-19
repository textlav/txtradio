import { CONFIG } from "./config.js";

const DESTINOS = { newsletter: () => CONFIG.FORM_NEWSLETTER_URL, set: () => CONFIG.FORM_SET_URL };

export function iniciarForms() {
  document.querySelectorAll("form[data-form]").forEach(f => {
    f.addEventListener("submit", async e => {
      e.preventDefault();
      const aviso = f.querySelector(".aviso");
      const url = DESTINOS[f.dataset.form]?.();
      if (!url) {
        aviso.textContent = "Formulario todavía no conectado. Escribinos por Instagram mientras tanto.";
        return;
      }
      try {
        const r = await fetch(url, { method: "POST", body: new FormData(f), headers: { Accept: "application/json" } });
        if (!r.ok) throw new Error(r.status);
        f.reset();
        aviso.textContent = "Enviado. Gracias.";
      } catch {
        aviso.textContent = "No se pudo enviar. Probá de nuevo en unos minutos.";
      }
    });
  });
}
