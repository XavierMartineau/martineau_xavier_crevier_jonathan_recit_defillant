// Récupère les éléments HTML utilisés pour afficher la dataviz.
<<<<<<< HEAD
// Sélectionne la zone affichant la durée totale de lecture.
const affichageTemps = document.querySelector("#dataviz-temps");
// Sélectionne la zone affichant le pourcentage de progression.
const affichageProgression = document.querySelector("#dataviz-progression");
// Sélectionne la zone affichant l'heure reçue de Time.now.
const affichageHeure = document.querySelector("#dataviz-heure");
// Sélectionne le canvas sur lequel sera tracée la courbe.
const graphique = document.querySelector("#dataviz-graphique");

// Signale une erreur si le panneau HTML n'a pas été ajouté.
if (!affichageTemps || !affichageProgression || !affichageHeure || !graphique) {
  // Arrête le module si le panneau ne contient pas tous les éléments attendus.
  throw new Error("Dataviz : éléments HTML manquants.");
}

// Prépare le contexte pour dessiner. Le texte reste visible s'il est indisponible.
const contexte = graphique.getContext("2d");
if (!contexte) {
  // Informe le développeur que le graphique ne pourra pas être dessiné.
  console.warn("Dataviz : graphique indisponible, les valeurs restent affichées.");
}

// Conserve le temps passé dans l'onglet visible et les points du graphique.
// Accumule les périodes de lecture déjà terminées, en millisecondes.
let tempsCumule = 0;
// Démarre une nouvelle période seulement si l'onglet est visible.
let debutVisible = document.hidden ? null : performance.now();
// Conserve les mesures de temps et de progression pour le tracé.
const points = [];

// Conserve l'heure reçue de Time.now et l'instant de sa réception.
// Contient l'heure UTC obtenue auprès de l'API, en millisecondes.
let heureApi = null;
// Sert de référence pour avancer l'heure sans rappeler l'API chaque seconde.
let momentReception = null;
=======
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
>>>>>>> 7b4a9b7b1d38c04e0cda82e6de8832c9ab72c469

const fmtHeure = new Intl.DateTimeFormat("fr-CA", {
  timeZone: "America/Toronto",
  hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false,
});

<<<<<<< HEAD
// Calcule le temps total passé sur la page pendant que l'onglet est visible.
function tempsEcoule() {
  // Ajoute au temps cumulé la durée de la période visible en cours, si elle existe.
  return tempsCumule +
    (debutVisible === null ? 0 : performance.now() - debutVisible);
}

// Calcule la position actuelle entre le début et la fin du document.
function progressionActuelle() {
  // Retire la hauteur de l'écran à celle du document pour obtenir la distance défilable.
  const hauteurDefilable = document.documentElement.scrollHeight - window.innerHeight;
  // Évite une division par zéro lorsque le document ne peut pas défiler.
  if (hauteurDefilable <= 0) return 0;
  // Exprime la position actuelle sous forme de proportion comprise entre 0 et 1.
  return Math.min(1, Math.max(0, window.scrollY / hauteurDefilable));
}

// Convertit les millisecondes en minutes et secondes, ou en heures si nécessaire.
function formaterTemps(millisecondes) {
  // Ignore les fractions de seconde pour obtenir une durée lisible.
  const secondes = Math.floor(millisecondes / 1000);
  // Calcule les heures complètes écoulées.
  const heures = Math.floor(secondes / 3600);
  // Calcule les minutes restantes après les heures complètes.
  const minutes = Math.floor((secondes % 3600) / 60);
  // Calcule les secondes restantes après les minutes complètes.
  const reste = secondes % 60;
  // Ajoute un zéro aux valeurs inférieures à dix.
  const deuxChiffres = (valeur) => String(valeur).padStart(2, "0");

  // Affiche les heures seulement lorsque la lecture dépasse une heure.
  if (heures > 0) {
    return `${deuxChiffres(heures)}:${deuxChiffres(minutes)}:${deuxChiffres(reste)}`;
  }
  // Sinon, affiche uniquement les minutes et les secondes.
  return `${deuxChiffres(minutes)}:${deuxChiffres(reste)}`;
}

// Avance localement l'heure fournie par l'API depuis sa réception.
function heureToronto() {
  // Attend que l'heure et son instant de réception soient tous deux connus.
  if (heureApi === null || momentReception === null) return null;
  // Ajoute le temps écoulé depuis la réponse et formate la date pour Toronto.
  return formatHeure.format(new Date(heureApi + performance.now() - momentReception));
}

// Demande l'heure de Toronto à la véritable API publique Time.now.
async function chargerHeureApi() {
  // Utilise le fuseau de Toronto sans envoyer les mesures de lecture.
  const url = "https://time.now/developer/api/time?timezone=America%2FToronto";
  // Attend la réponse HTTP de l'API avant de poursuivre.
  const response = await fetch(url);

  // Vérifie que le serveur a bien répondu avant de lire les données JSON.
  if (!response.ok) {
    throw new Error(`Time.now : erreur HTTP ${response.status}`);
  }

  // Vérifie que l'heure et le fuseau reçus peuvent être utilisés.
  const data = await response.json();
  // Convertit la date UTC en millisecondes seulement si elle est une chaîne.
  const date = typeof data.utc_datetime === "string" ? Date.parse(data.utc_datetime) : NaN;
  // Rejette une date invalide ou un fuseau différent de celui demandé.
  if (!Number.isFinite(date) || data.timezone !== "America/Toronto") {
    throw new Error("Time.now : réponse JSON invalide ou fuseau inattendu.");
  }

  // Mémorise l'heure et actualise l'affichage.
  // Stocke la date reçue pour servir de point de départ à l'horloge.
  heureApi = date;
  // Note l'instant local afin de calculer le temps écoulé depuis la réponse.
  momentReception = performance.now();
  // Met immédiatement à jour le panneau et le graphique.
  actualiser();
}

// Stocke au maximum un point par seconde pour représenter la lecture.
function enregistrerPoint(temps, progression) {
  // Arrondit le temps à la seconde pour limiter le nombre de points conservés.
  const seconde = Math.floor(temps / 1000);
  // Associe la seconde courante à la progression observée.
  const point = { seconde, progression };
  // Consulte le dernier point pour savoir s'il correspond à la même seconde.
  const dernier = points[points.length - 1];

  // Remplace le point de la même seconde si le visiteur défile plusieurs fois.
  if (dernier && dernier.seconde === seconde) {
    // Garde la position la plus récente pour cette seconde.
    points[points.length - 1] = point;
  } else {
    // Ajoute une nouvelle mesure lorsque la seconde a changé.
    points.push(point);
  }
}

// Dessine les axes et la courbe de progression sur le canvas.
function dessinerGraphique() {
  // Ne dessine rien si le navigateur n'a pas fourni de contexte 2D.
  if (!contexte) return;

  // Récupère les dimensions internes du canvas, indépendantes de son style CSS.
  const largeur = graphique.width;
  const hauteur = graphique.height;
  // Définit les marges réservées aux axes et à leurs étiquettes.
  const gauche = 50;
  const droite = largeur - 20;
  const haut = 20;
  const bas = hauteur - 35;
  // Utilise le dernier point pour définir la durée totale représentée.
  const derniereSeconde = points[points.length - 1].seconde;
  // Garde une durée minimale de 1 pour éviter une division par zéro.
  const duree = Math.max(1, derniereSeconde);

  // Efface le graphique précédent et trace les axes.
  contexte.clearRect(0, 0, largeur, hauteur);
  // Choisit la couleur et l'épaisseur des axes.
  contexte.strokeStyle = "#b8c5d6";
  contexte.lineWidth = 2;
  // Dessine d'abord l'axe vertical, puis l'axe horizontal.
  contexte.beginPath();
  contexte.moveTo(gauche, haut);
  contexte.lineTo(gauche, bas);
  contexte.lineTo(droite, bas);
  contexte.stroke();

  // Affiche les repères de temps, de progression et l'heure de l'API.
  // Définit la couleur et la police communes aux étiquettes.
  contexte.fillStyle = "#f0f2f8";
  contexte.font = "16px sans-serif";
  contexte.fillText("100 %", 2, haut + 5);
  contexte.fillText("0 %", 10, bas);
  contexte.fillText("0:00", gauche, hauteur - 10);
  // Aligne les dernières valeurs sur le bord droit du graphique.
  contexte.textAlign = "right";
  contexte.fillText(formaterTemps(derniereSeconde * 1000), droite, hauteur - 10);
  const heure = heureToronto();
  // Ajoute l'heure uniquement lorsque l'API a répondu avec succès.
  if (heure) contexte.fillText(`Toronto : ${heure}`, droite, haut + 5);
  // Rétablit l'alignement par défaut pour les prochains dessins.
  contexte.textAlign = "start";

  // Relie les points selon le temps écoulé et la position de défilement.
  // Utilise une ligne cyan pour distinguer la courbe des axes.
  contexte.strokeStyle = "#00e5ff";
  contexte.lineWidth = 3;
  contexte.beginPath();
  // Convertit chaque mesure en coordonnées à l'intérieur des axes.
  points.forEach((point, index) => {
    const x = gauche + (point.seconde / duree) * (droite - gauche);
    const y = bas - point.progression * (bas - haut);
    // Commence au premier point puis trace les segments vers les points suivants.
    if (index === 0) contexte.moveTo(x, y);
    else contexte.lineTo(x, y);
  });
  // Affiche la courbe construite à partir de toutes les mesures.
  contexte.stroke();
=======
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
>>>>>>> 7b4a9b7b1d38c04e0cda82e6de8832c9ab72c469
}

function actualiser() {
  // Mesure la durée et la position actuelles.
  const temps = tempsEcoule();
  const progression = progressionActuelle();
<<<<<<< HEAD
  // Met les valeurs lisibles à jour dans le panneau.
  affichageTemps.textContent = formaterTemps(temps);
  affichageProgression.textContent = `${Math.round(progression * 100)} %`;
  // Récupère l'heure courante calculée à partir de la réponse API.
  const heure = heureToronto();
  // Conserve le message de chargement ou d'erreur tant qu'aucune heure n'existe.
  if (heure) affichageHeure.textContent = heure;
  // Enregistre la nouvelle mesure avant de redessiner la courbe.
  enregistrerPoint(temps, progression);
=======
  el.temps.textContent = fmtDuree(temps);
  el.progression.textContent = `${Math.round(progression * 100)} %`;
  const heure = heureToronto();
  if (heure) el.heure.textContent = heure;

  // Maximum un point par seconde ; on remplace celui de la même seconde.
  const point = { seconde: Math.floor(temps / 1000), progression };
  if (points.at(-1)?.seconde === point.seconde) points[points.length - 1] = point;
  else points.push(point);

>>>>>>> 7b4a9b7b1d38c04e0cda82e6de8832c9ab72c469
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
<<<<<<< HEAD
  // À la sortie de l'onglet, ajoute la période visible au compteur cumulé.
  if (document.hidden && debutVisible !== null) {
    tempsCumule += performance.now() - debutVisible;
    // Marque l'absence de période de lecture active.
    debutVisible = null;
  } else if (!document.hidden && debutVisible === null) {
    // Au retour, démarre une nouvelle période visible.
    debutVisible = performance.now();
=======
  if (document.hidden && debut !== null) {
    cumul += performance.now() - debut;
    debut = null;
  } else if (!document.hidden && debut === null) {
    debut = performance.now();
>>>>>>> 7b4a9b7b1d38c04e0cda82e6de8832c9ab72c469
  }
  // Répercute immédiatement le changement d'état dans le panneau.
  actualiser();
});

window.addEventListener("scroll", planifier, { passive: true });
window.addEventListener("resize", planifier);
window.setInterval(() => { if (!document.hidden) actualiser(); }, 1000);

actualiser();
<<<<<<< HEAD
chargerHeureApi().catch((error) => {
  // Journalise l'échec et affiche un message sans interrompre le compteur local.
  console.error("Dataviz : impossible de charger l'heure mondiale.", error);
  affichageHeure.textContent = "Heure API indisponible";
});
=======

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
>>>>>>> 7b4a9b7b1d38c04e0cda82e6de8832c9ab72c469
