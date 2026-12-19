import { CONFIG } from "./config.js";
import { $ } from "./utils.js";
import { iniciarGrilla } from "./schedule.js";
import { iniciarPlayer } from "./player.js";
import { iniciarTracklist } from "./tracklist.js";
import { iniciarContenido } from "./content.js";
import { iniciarForms } from "./forms.js";

if (CONFIG.CAFECITO_URL) $("link-cafecito").href = CONFIG.CAFECITO_URL;
if (CONFIG.INSTAGRAM_URL) $("link-instagram").href = CONFIG.INSTAGRAM_URL;

iniciarGrilla();
iniciarPlayer();
iniciarTracklist();
iniciarContenido();
iniciarForms();
