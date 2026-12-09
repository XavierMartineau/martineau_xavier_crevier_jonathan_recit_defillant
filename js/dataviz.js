// Rassemble les éléments HTML qui servent à afficher la dataviz.
const el = {};
// Parcourt les suffixes des identifiants des quatre éléments nécessaires.
for (const id of ["temps", "progression", "heure", "graphique"]) {
  // Recherche chaque élément et le conserve sous son suffixe dans l'objet.
  el[id] = document.querySelector(`#dataviz-${id}`);
}
// Vérifie que le panneau contient bien tous les éléments attendus.
if (!el.temps || !el.progression || !el.heure || !el.graphique) {
  // Arrête le module et indique que le HTML est incomplet.
  throw new Error("Dataviz : éléments HTML manquants.");
}
const panneau = el.graphique.closest("details");
if (!panneau) throw new Error("Dataviz : panneau repliable manquant.");

// Récupère le contexte de dessin ; le texte reste disponible sans contexte.
const ctx = el.graphique.getContext("2d");

// Conserve les mesures nécessaires pour dessiner la courbe.
const points = [];
// Additionne les périodes de lecture visibles déjà terminées, en millisecondes.
let cumul = 0;
// Démarre une période de lecture seulement si l'onglet est visible.
let debut = document.hidden ? null : performance.now();
// Conserve l'heure reçue de l'API lorsqu'elle est disponible.
let heureApi = null;
// Conserve l'instant local auquel la réponse de l'API a été traitée.
let reception = null;

// Prépare le format français canadien pour afficher l'heure de Toronto.
const fmtHeure = new Intl.DateTimeFormat("fr-CA", {
  timeZone: "America/Toronto",
  hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false,
});

// Transforme la durée en millisecondes en texte lisible.
const fmtDuree = (ms) => {
  // Retire les fractions de seconde.
  const s = Math.floor(ms / 1000);
  // Calcule les heures, les minutes restantes et les secondes restantes.
  const h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
  // Ajoute un zéro devant les valeurs à un seul chiffre.
  const d2 = (v) => String(v).padStart(2, "0");
  // Affiche les heures seulement si au moins une heure s'est écoulée.
  return h > 0 ? `${d2(h)}:${d2(m)}:${d2(sec)}` : `${d2(m)}:${d2(sec)}`;
};

// Ajoute la période visible en cours au temps de lecture déjà cumulé.
const tempsEcoule = () =>
  cumul + (debut === null ? 0 : performance.now() - debut);

// Calcule la position actuelle du visiteur dans le document.
const progressionActuelle = () => {
  // Soustrait la hauteur visible à la hauteur totale pour trouver la distance défilable.
  const h = document.documentElement.scrollHeight - window.innerHeight;
  // Limite la progression entre 0 et 1, ou renvoie 0 si rien ne défile.
  return h > 0 ? Math.min(1, Math.max(0, window.scrollY / h)) : 0;
};

// Avance l'heure reçue de l'API avec le temps local écoulé depuis sa réception.
const heureToronto = () =>
  heureApi === null ? null
    : fmtHeure.format(new Date(heureApi + performance.now() - reception));

// Dessine les axes et la courbe de progression dans le canvas.
function dessinerGraphique() {
  // Ne dessine pas sans contexte ou sans mesure à représenter.
  if (!ctx || points.length === 0 || !panneau.open) return;

  // Lit les dimensions internes du canvas utilisées pour les coordonnées.
  const largeur = el.graphique.width, hauteur = el.graphique.height;
  // Définit les limites du graphique en laissant de la place aux étiquettes.
  const gauche = 50, droite = largeur - 20, haut = 20, bas = hauteur - 35;
  // Récupère la seconde correspondant à la dernière mesure.
  const derniereSeconde = points.at(-1).seconde;
  // Prévoit une durée minimale pour éviter une division par zéro.
  const duree = Math.max(1, derniereSeconde);

  // Efface le dessin précédent avant de tracer les nouvelles valeurs.
  ctx.clearRect(0, 0, largeur, hauteur);
  // Choisit la couleur des axes.
  ctx.strokeStyle = "#b8c5d6";
  // Définit l'épaisseur des axes.
  ctx.lineWidth = 2;
  // Prépare le tracé des axes.
  ctx.beginPath();
  // Place le début du tracé en haut de l'axe vertical.
  ctx.moveTo(gauche, haut);
  // Trace l'axe vertical vers le bas.
  ctx.lineTo(gauche, bas);
  // Trace l'axe horizontal vers la droite.
  ctx.lineTo(droite, bas);
  // Affiche les axes.
  ctx.stroke();

  // Choisit la couleur des étiquettes du graphique.
  ctx.fillStyle = "#f0f2f8";
  // Définit la police utilisée pour les étiquettes.
  ctx.font = "16px sans-serif";
  // Affiche la progression maximale en haut de l'axe vertical.
  ctx.fillText("100 %", 2, haut + 5);
  // Affiche la progression minimale en bas de l'axe vertical.
  ctx.fillText("0 %", 10, bas);
  // Affiche le début de la durée sous l'axe horizontal.
  ctx.fillText("0:00", gauche, hauteur - 10);
  // Aligne les prochaines étiquettes sur leur bord droit.
  ctx.textAlign = "right";
  // Affiche la durée de la dernière mesure au bout de l'axe horizontal.
  ctx.fillText(fmtDuree(derniereSeconde * 1000), droite, hauteur - 10);
  // Récupère l'heure courante calculée à partir de la réponse de l'API.
  const heure = heureToronto();
  // Affiche l'heure sur le graphique si elle est disponible.
  if (heure) ctx.fillText(`Toronto : ${heure}`, droite, haut + 5);
  // Rétablit l'alignement initial pour le prochain dessin.
  ctx.textAlign = "start";

  // Choisit une couleur distincte pour la courbe de progression.
  ctx.strokeStyle = "#00e5ff";
  // Définit l'épaisseur de la courbe.
  ctx.lineWidth = 3;
  // Prépare un nouveau tracé pour la courbe.
  ctx.beginPath();
  // Parcourt les mesures enregistrées dans leur ordre chronologique.
  points.forEach(({ seconde, progression }, i) => {
    // Place le point horizontalement selon le temps écoulé.
    const x = gauche + (seconde / duree) * (droite - gauche);
    // Place le point verticalement selon la progression de défilement.
    const y = bas - progression * (bas - haut);
    // Commence au premier point puis relie les points suivants.
    i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
  });
  // Affiche la courbe ainsi construite.
  ctx.stroke();
}

// Dessine le graphique à son ouverture, après avoir évité les rendus cachés.
panneau.addEventListener("toggle", () => {
  if (panneau.open) dessinerGraphique();
});

// Actualise les mesures visibles et le graphique.
function actualiser() {
  // Mesure le temps passé dans l'onglet visible.
  const temps = tempsEcoule();
  // Mesure la position actuelle dans le document.
  const progression = progressionActuelle();
  // Affiche la durée dans le panneau.
  el.temps.textContent = fmtDuree(temps);
  // Convertit la progression en pourcentage entier et l'affiche.
  el.progression.textContent = `${Math.round(progression * 100)} %`;
  // Récupère l'heure calculée à partir de la réponse de l'API.
  const heure = heureToronto();
  // Met l'heure à jour seulement lorsqu'elle est disponible.
  if (heure) el.heure.textContent = heure;

  // Prépare une mesure avec la seconde entière et la progression actuelle.
  const point = { seconde: Math.floor(temps / 1000), progression };
  // Remplace le dernier point si une mesure existe déjà pour cette seconde.
  if (points.at(-1)?.seconde === point.seconde) points[points.length - 1] = point;
  // Sinon, ajoute une mesure pour la nouvelle seconde.
  else points.push(point);

  // Redessine le graphique avec la mesure actualisée.
  dessinerGraphique();
}

// Empêche de demander plusieurs rafraîchissements pour une même image.
let frameEnCours = false;
// Regroupe les événements de défilement et de redimensionnement par image.
function planifier() {
  // Ne planifie rien si un rafraîchissement est déjà en attente.
  if (frameEnCours) return;
  // Marque le rafraîchissement comme en attente.
  frameEnCours = true;
  // Libère la planification et actualise les mesures à la prochaine image.
  requestAnimationFrame(() => { frameEnCours = false; actualiser(); });
}

// Met le compteur en pause ou le reprend lorsque la visibilité change.
document.addEventListener("visibilitychange", () => {
  // Termine la période en cours quand l'onglet devient caché.
  if (document.hidden && debut !== null) {
    // Ajoute cette période au temps visible déjà cumulé.
    cumul += performance.now() - debut;
    // Indique qu'aucune période visible n'est en cours.
    debut = null;
  } else if (!document.hidden && debut === null) {
    // Démarre une nouvelle période lorsque l'onglet redevient visible.
    debut = performance.now();
  }
  // Affiche immédiatement les valeurs après le changement de visibilité.
  actualiser();
});

// Planifie une mise à jour lors du défilement sans bloquer le navigateur.
window.addEventListener("scroll", planifier, { passive: true });
// Planifie une mise à jour si les dimensions de la fenêtre changent.
window.addEventListener("resize", planifier);
// Actualise le compteur chaque seconde uniquement lorsque l'onglet est visible.
window.setInterval(() => { if (!document.hidden) actualiser(); }, 1000);

// Affiche les premières mesures locales dès le chargement du module.
actualiser();

// Demande l'heure de Toronto à l'API publique Time.now.
fetch("https://time.now/developer/api/time?timezone=America%2FToronto")
  .then(async (r) => {
    // Signale toute réponse HTTP indiquant un échec.
    if (!r.ok) throw new Error(`Time.now : erreur HTTP ${r.status}`);
    // Lit les données JSON renvoyées par le serveur.
    const data = await r.json();
    // Convertit la date UTC reçue en millisecondes.
    const date = Date.parse(data.utc_datetime ?? "");
    // Vérifie que la date est valide et que le fuseau est celui demandé.
    if (!Number.isFinite(date) || data.timezone !== "America/Toronto") {
      // Signale une réponse inutilisable au gestionnaire d'erreur.
      throw new Error("Time.now : réponse JSON invalide ou fuseau inattendu.");
    }
    // Stocke la date reçue comme point de départ de l'horloge.
    heureApi = date;
    // Mémorise l'instant local de réception pour avancer l'horloge.
    reception = performance.now();
    // Affiche immédiatement l'heure reçue.
    actualiser();
  })
  .catch((error) => {
    // Consigne l'erreur pour faciliter le diagnostic.
    console.error("Dataviz : impossible de charger l'heure mondiale.", error);
    // Informe le visiteur sans interrompre les mesures locales.
    el.heure.textContent = "Heure API indisponible";
  });
