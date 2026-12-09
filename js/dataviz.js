// Récupère les éléments HTML utilisés pour afficher la dataviz.
const el = {};
for (const id of ["temps", "progression", "heure", "graphique"]) {
  el[id] = document.querySelector(`#dataviz-${id}`);
}
if (!el.temps || !el.progression || !el.heure || !el.graphique) {
  throw new Error("Dataviz : éléments HTML manquants.");
}

// Contexte de dessin ; sans canvas, les valeurs textuelles restent affichées.
const ctx = el.graphique.getContext("2d");

const points = [];
let cumul = 0;
let debut = document.hidden ? null : performance.now();
let heureApi = null;
let reception = null;

const fmtHeure = new Intl.DateTimeFormat("fr-CA", {
  timeZone: "America/Toronto",
  hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false,
});

const fmtDuree = (ms) => {
  const s = Math.floor(ms / 1000);
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
  const d2 = (v) => String(v).padStart(2, "0");
  return h > 0 ? `${d2(h)}:${d2(m)}:${d2(sec)}` : `${d2(m)}:${d2(sec)}`;
};

const tempsEcoule = () =>
  cumul + (debut === null ? 0 : performance.now() - debut);

const progressionActuelle = () => {
  const h = document.documentElement.scrollHeight - window.innerHeight;
  return h > 0 ? Math.min(1, Math.max(0, window.scrollY / h)) : 0;
};

const heureToronto = () =>
  heureApi === null ? null
    : fmtHeure.format(new Date(heureApi + performance.now() - reception));

function dessinerGraphique() {
  if (!ctx || points.length === 0) return;

  const largeur = el.graphique.width, hauteur = el.graphique.height;
  const gauche = 50, droite = largeur - 20, haut = 20, bas = hauteur - 35;
  const derniereSeconde = points.at(-1).seconde;
  const duree = Math.max(1, derniereSeconde);

  ctx.clearRect(0, 0, largeur, hauteur);
  ctx.strokeStyle = "#b8c5d6";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(gauche, haut);
  ctx.lineTo(gauche, bas);
  ctx.lineTo(droite, bas);
  ctx.stroke();

  ctx.fillStyle = "#f0f2f8";
  ctx.font = "16px sans-serif";
  ctx.fillText("100 %", 2, haut + 5);
  ctx.fillText("0 %", 10, bas);
  ctx.fillText("0:00", gauche, hauteur - 10);
  ctx.textAlign = "right";
  ctx.fillText(fmtDuree(derniereSeconde * 1000), droite, hauteur - 10);
  const heure = heureToronto();
  if (heure) ctx.fillText(`Toronto : ${heure}`, droite, haut + 5);
  ctx.textAlign = "start";

  ctx.strokeStyle = "#00e5ff";
  ctx.lineWidth = 3;
  ctx.beginPath();
  points.forEach(({ seconde, progression }, i) => {
    const x = gauche + (seconde / duree) * (droite - gauche);
    const y = bas - progression * (bas - haut);
    i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
  });
  ctx.stroke();
}

function actualiser() {
  const temps = tempsEcoule();
  const progression = progressionActuelle();
  el.temps.textContent = fmtDuree(temps);
  el.progression.textContent = `${Math.round(progression * 100)} %`;
  const heure = heureToronto();
  if (heure) el.heure.textContent = heure;

  // Maximum un point par seconde ; on remplace celui de la même seconde.
  const point = { seconde: Math.floor(temps / 1000), progression };
  if (points.at(-1)?.seconde === point.seconde) points[points.length - 1] = point;
  else points.push(point);

  dessinerGraphique();
}

// Coalesce les rafraîchissements : une frame max, même en cas de rafale de scroll.
let frameEnCours = false;
function planifier() {
  if (frameEnCours) return;
  frameEnCours = true;
  requestAnimationFrame(() => { frameEnCours = false; actualiser(); });
}

document.addEventListener("visibilitychange", () => {
  if (document.hidden && debut !== null) {
    cumul += performance.now() - debut;
    debut = null;
  } else if (!document.hidden && debut === null) {
    debut = performance.now();
  }
  actualiser();
});

window.addEventListener("scroll", planifier, { passive: true });
window.addEventListener("resize", planifier);
window.setInterval(() => { if (!document.hidden) actualiser(); }, 1000);

actualiser();

fetch("https://time.now/developer/api/time?timezone=America%2FToronto")
  .then(async (r) => {
    if (!r.ok) throw new Error(`Time.now : erreur HTTP ${r.status}`);
    const data = await r.json();
    const date = Date.parse(data.utc_datetime ?? "");
    if (!Number.isFinite(date) || data.timezone !== "America/Toronto") {
      throw new Error("Time.now : réponse JSON invalide ou fuseau inattendu.");
    }
    heureApi = date;
    reception = performance.now();
    actualiser();
  })
  .catch((error) => {
    console.error("Dataviz : impossible de charger l'heure mondiale.", error);
    el.heure.textContent = "Heure API indisponible";
  });