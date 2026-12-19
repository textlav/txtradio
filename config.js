/* Configuración central. Editar solo este archivo para conectar servicios. */
export const CONFIG = {
  // URL del stream de audio (Icecast, AzuraCast, etc.). Ej: "https://radio.ejemplo.com/listen/txt/radio.mp3"
  STREAM_URL: "",
  // URL de "now playing". Soporta AzuraCast (now_playing.song) o JSON {artist, title}
  NOWPLAYING_URL: "",
  POLL_MS: 15000,

  CAFECITO_URL: "",
  INSTAGRAM_URL: "",

  // Endpoints de formularios (Formspree, Getform, backend propio). Reciben POST con FormData.
  FORM_NEWSLETTER_URL: "",
  FORM_SET_URL: "",

  TIMEZONE: "America/Argentina/Buenos_Aires"
};
