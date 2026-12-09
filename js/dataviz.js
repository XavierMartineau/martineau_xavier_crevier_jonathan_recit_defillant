// Récupère les éléments HTML utilisés pour afficher la dataviz.
const affichageTemps = document.querySelector("#dataviz-temps");
const affichageProgression = document.querySelector("#dataviz-progression");
const affichageHeure = document.querySelector("#dataviz-heure");
const graphique = document.querySelector("#dataviz-graphique");

// Signale une erreur si le panneau HTML n'a pas été ajouté.
if (!affichageTemps || !affichageProgression || !affichageHeure || !graphique) {
  throw new Error("Dataviz : éléments HTML manquants.");
}

// Prépare le contexte pour dessiner. Le texte reste visible s'il est indisponible.
const contexte = graphique.getContext("2d");
if (!contexte) {
  console.warn("Dataviz : graphique indisponible, les valeurs restent affichées.");
}

// Conserve le temps passé dans l'onglet visible et les points du graphique.
let tempsCumule = 0;
let debutVisible = document.hidden ? null : performance.now();
const points = [];

// Conserve l'heure reçue de Time.now et l'instant de sa réception.
let heureApi = null;
let momentReception = null;

// Prépare le format d'affichage pour le fuseau de Toronto.
const formatHeure = new Intl.DateTimeFormat("fr-CA", {
  timeZone: "America/Toronto",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: false,
});

// Calcule le temps total passé sur la page pendant que l'onglet est visible.
function tempsEcoule() {
  return tempsCumule +
    (debutVisible === null ? 0 : performance.now() - debutVisible);
}

// Calcule la position actuelle entre le début et la fin du document.
function progressionActuelle() {
  const hauteurDefilable = document.documentElement.scrollHeight - window.innerHeight;
  if (hauteurDefilable <= 0) return 0;
  return Math.min(1, Math.max(0, window.scrollY / hauteurDefilable));
}

// Convertit les millisecondes en minutes et secondes, ou en heures si nécessaire.
function formaterTemps(millisecondes) {
  const secondes = Math.floor(millisecondes / 1000);
  const heures = Math.floor(secondes / 3600);
  const minutes = Math.floor((secondes % 3600) / 60);
  const reste = secondes % 60;
  const deuxChiffres = (valeur) => String(valeur).padStart(2, "0");

  if (heures > 0) {
    return `${deuxChiffres(heures)}:${deuxChiffres(minutes)}:${deuxChiffres(reste)}`;
  }
  return `${deuxChiffres(minutes)}:${deuxChiffres(reste)}`;
}

// Avance localement l'heure fournie par l'API depuis sa réception.
function heureToronto() {
  if (heureApi === null || momentReception === null) return null;
  return formatHeure.format(new Date(heureApi + performance.now() - momentReception));
}

// Demande l'heure de Toronto à la véritable API publique Time.now.
async function chargerHeureApi() {
  const url = "https://time.now/developer/api/time?timezone=America%2FToronto";
  const response = await fetch(url);

  // Vérifie que le serveur a bien répondu avant de lire les données JSON.
  if (!response.ok) {
    throw new Error(`Time.now : erreur HTTP ${response.status}`);
  }

  // Vérifie que l'heure et le fuseau reçus peuvent être utilisés.
  const data = await response.json();
  const date = typeof data.utc_datetime === "string" ? Date.parse(data.utc_datetime) : NaN;
  if (!Number.isFinite(date) || data.timezone !== "America/Toronto") {
    throw new Error("Time.now : réponse JSON invalide ou fuseau inattendu.");
  }

  // Mémorise l'heure et actualise l'affichage.
  heureApi = date;
  momentReception = performance.now();
  actualiser();
}

// Stocke au maximum un point par seconde pour représenter la lecture.
function enregistrerPoint(temps, progression) {
  const seconde = Math.floor(temps / 1000);
  const point = { seconde, progression };
  const dernier = points[points.length - 1];

  // Remplace le point de la même seconde si le visiteur défile plusieurs fois.
  if (dernier && dernier.seconde === seconde) {
    points[points.length - 1] = point;
  } else {
    points.push(point);
  }
}

// Dessine les axes et la courbe de progression sur le canvas.
function dessinerGraphique() {
  if (!contexte) return;

  const largeur = graphique.width;
  const hauteur = graphique.height;
  const gauche = 50;
  const droite = largeur - 20;
  const haut = 20;
  const bas = hauteur - 35;
  const derniereSeconde = points[points.length - 1].seconde;
  const duree = Math.max(1, derniereSeconde);

  // Efface le graphique précédent et trace les axes.
  contexte.clearRect(0, 0, largeur, hauteur);
  contexte.strokeStyle = "#b8c5d6";
  contexte.lineWidth = 2;
  contexte.beginPath();
  contexte.moveTo(gauche, haut);
  contexte.lineTo(gauche, bas);
  contexte.lineTo(droite, bas);
  contexte.stroke();

  // Affiche les repères de temps, de progression et l'heure de l'API.
  contexte.fillStyle = "#f0f2f8";
  contexte.font = "16px sans-serif";
  contexte.fillText("100 %", 2, haut + 5);
  contexte.fillText("0 %", 10, bas);
  contexte.fillText("0:00", gauche, hauteur - 10);
  contexte.textAlign = "right";
  contexte.fillText(formaterTemps(derniereSeconde * 1000), droite, hauteur - 10);
  const heure = heureToronto();
  if (heure) contexte.fillText(`Toronto : ${heure}`, droite, haut + 5);
  contexte.textAlign = "start";

  // Relie les points selon le temps écoulé et la position de défilement.
  contexte.strokeStyle = "#00e5ff";
  contexte.lineWidth = 3;
  contexte.beginPath();
  points.forEach((point, index) => {
    const x = gauche + (point.seconde / duree) * (droite - gauche);
    const y = bas - point.progression * (bas - haut);
    if (index === 0) contexte.moveTo(x, y);
    else contexte.lineTo(x, y);
  });
  contexte.stroke();
}

// Met à jour les textes et le graphique avec les dernières mesures.
function actualiser() {
  const temps = tempsEcoule();
  const progression = progressionActuelle();
  affichageTemps.textContent = formaterTemps(temps);
  affichageProgression.textContent = `${Math.round(progression * 100)} %`;
  const heure = heureToronto();
  if (heure) affichageHeure.textContent = heure;
  enregistrerPoint(temps, progression);
  dessinerGraphique();
}

// Met le compteur en pause lorsque l'onglet est caché, puis le reprend au retour.
document.addEventListener("visibilitychange", () => {
  if (document.hidden && debutVisible !== null) {
    tempsCumule += performance.now() - debutVisible;
    debutVisible = null;
  } else if (!document.hidden && debutVisible === null) {
    debutVisible = performance.now();
  }
  actualiser();
});

// Actualise la progression au défilement et au redimensionnement de la fenêtre.
window.addEventListener("scroll", actualiser, { passive: true });
window.addEventListener("resize", actualiser);

// Actualise le temps chaque seconde pendant que l'onglet est visible.
window.setInterval(() => {
  if (!document.hidden) actualiser();
}, 1000);

// Affiche les premières valeurs, puis charge l'heure mondiale.
actualiser();
chargerHeureApi().catch((error) => {
  console.error("Dataviz : impossible de charger l'heure mondiale.", error);
  affichageHeure.textContent = "Heure API indisponible";
});