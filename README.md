# TXT RADIO

Radio online 24 h. Buenos Aires / Viedma.
Plataforma de descubrimiento musical, hecha por amantes de la música para amantes de la música. Una señal sin algoritmos.

Sitio: https://textlav.github.io/txtradio/

> "TXT" es la abreviatura de Teletext. La marca pasa a ser solo **TXT RADIO** (antes Teletext Radio).

## Estado

Renovación total en curso, sin fecha de relanzamiento. Prioridad actual: estética y dirección artística.

## Estructura del repo

```
index.html          Página única (estructura y contenido fijo)
fondo.jpg           Imagen de fondo del hero
css/
  base.css          Variables, tipografía, layout y secciones
  player.css        Reproductor fijo
js/
  config.js         Única configuración: stream, Cafecito, formularios (editar acá)
  main.js           Punto de entrada
  schedule.js       Grilla y "ahora / a continuación" (hora de Buenos Aires)
  player.js         Reproducción de audio y volumen
  tracklist.js      Pista en vivo e historial (AzuraCast o JSON simple)
  content.js        Render de Latest y Events desde JSON
  forms.js          Newsletter y propuesta de sets
  utils.js          Funciones comunes
data/
  grilla.json       Programación (editable sin tocar código)
  pistas.json       Pistas manuales mientras no hay streaming
  latest.json       Entradas de Latest
  events.json       Eventos
docs/               Brief, análisis, rediseño y pendientes
```

## Cómo correrlo

Usa módulos ES y `fetch`, por lo que necesita un servidor (no funciona abriendo el archivo con doble clic). Local: `python3 -m http.server` y abrir `http://localhost:8000`. En producción: GitHub Pages.

## Cómo editar contenido

- **Grilla**: `data/grilla.json`. Campos: `hora` (0 a 23), `nombre`, `detalle`, `descripcion`, `dias` opcional (`Mon`, `Tue`, `Wed`, `Thu`, `Fri`, `Sat`, `Sun`).
- **Latest / Events**: `items` con `titulo`, `fecha`, `texto` y `enlace` opcional.
- **Pistas**: `pistas` con `artista` y `titulo`.
- **Stream y enlaces**: `js/config.js`.

## Stack actual

HTML + CSS + JavaScript (módulos ES, sin build), tipografías Space Mono y Space Grotesk (Google Fonts), GitHub Pages. Sin build ni dependencias.

## Equipo

- **Emi**: página, mantenimiento, logística técnica, algo de curaduría.
- **Mica**: curaduría nueva.

## Ecosistema

- Sello: Potze (@p_o_t_z_e)
- YouTube: @txtradio
- Apoyo: Cafecito, Orto Galería, Teletextlab, Cyberespacio

## Antecedentes

Teletext Lab (txttlab) es el laboratorio que dio origen al proyecto "Teletext Radio Online": plataforma experimental de transmisión de audio (reproductor online, interfaz responsiva, listas de reproducción, modo oscuro/claro). Era un desarrollo en pruebas técnicas, no un servicio activo.
