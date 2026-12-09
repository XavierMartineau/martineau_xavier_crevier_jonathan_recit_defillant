// ============================================================================
// Point d'entrée du récit
// Charge les données JSON, sélectionne le module de chaque chapitre, construit
// les sections du DOM, puis active les animations compatibles avec le scroll.
// ============================================================================

// Modules responsables de la structure et des animations propres à chaque chapitre.
// Charge cette dépendance pour rendre disponibles les fonctions du module.
import * as ch00 from "./chapitre/chapitre_0.js";
// Charge cette dépendance pour rendre disponibles les fonctions du module.
import * as ch01 from "./chapitre/chapitre_1.js";
// Charge cette dépendance pour rendre disponibles les fonctions du module.
import * as ch02 from "./chapitre/chapitre_2.js";
// Charge cette dépendance pour rendre disponibles les fonctions du module.
import * as ch03 from "./chapitre/chapitre_3.js";
// Charge cette dépendance pour rendre disponibles les fonctions du module.
import * as ch04 from "./chapitre/chapitre_4.js";
// Charge cette dépendance pour rendre disponibles les fonctions du module.
import * as ch05 from "./chapitre/chapitre_5.js";
// Charge cette dépendance pour rendre disponibles les fonctions du module.
import * as ch06 from "./chapitre/chapitre_6.js";

// Navigation séparée : elle observe #recit jusqu'à l'injection des sections.
// Charge cette dépendance pour rendre disponibles les fonctions du module.
import "./navigation.js";

// Tableau utilisé comme registre : l'index correspond au numéro du chapitre.
// Déclare chapterModules pour conserver la valeur utilisée dans la suite de cette action.
const chapterModules = [ch00, ch01, ch02, ch03, ch04, ch05, ch06];

// Conteneur principal dans lequel tous les chapitres seront insérés.
// Déclare recit pour conserver la valeur utilisée dans la suite de cette action.
const recit = document.querySelector("#recit");

// Définit la fonction init pour isoler cette étape du récit.
async function init() {
  // La source centrale du récit décrit l'ordre, les textes et les médias.
  // Déclare response pour conserver la valeur utilisée dans la suite de cette action.
  const response = await fetch("data/data.json");
  // Vérifie cette condition avant de déclencher le traitement correspondant.
  if (!response.ok) {
    // Signale explicitement cette erreur pour qu’elle ne soit pas masquée.
    throw new Error(`Impossible de charger data/data.json (${response.status})`);
  }
  // Déclare chapters pour conserver la valeur utilisée dans la suite de cette action.
  const chapters = await response.json();

  // Construire toutes les sections en mémoire limite les mises à jour successives du DOM.
  // Construction des sections avant toute animation ou écoute du défilement.
  // Déclare sections pour conserver la valeur utilisée dans la suite de cette action.
  const sections = chapters.map((chapter) => {
    // Déclare module pour conserver la valeur utilisée dans la suite de cette action.
    const module = chapterModules[chapter.numero];
    // Vérifie cette condition avant de déclencher le traitement correspondant.
    if (!module) throw new Error(`Module manquant pour ${chapter.id}`);

    // Chaque classe ChaXX est reliée à sa feuille CSS spécifique.
    // Déclare section pour conserver la valeur utilisée dans la suite de cette action.
    const section = document.createElement("section");
    // Associe les classes CSS qui définissent l’apparence de cet élément.
    section.className = `chapter Cha${String(chapter.numero).padStart(2, "0")}`;
    // Attribue à cette section son identifiant de lien d’ancre.
    section.id = chapter.id;
    // Ajoute le contenu construit au bon endroit dans le document.
    section.appendChild(module.createMedia(chapter));
    // Renvoie ce résultat à la fonction ou à l’appelant.
    return section;
  });

  // Toutes les images sont chargées à la demande pour alléger la première vue.
  // Répète l’action pour chaque élément concerné.
  sections.forEach((section) => {
    // Répète l’action pour chaque élément concerné.
    section.querySelectorAll("img").forEach((img) => {
      // Demande au navigateur de charger cette image au moment opportun.
      // Demande au navigateur de charger cette image de façon différée.
      img.loading = "lazy";
    });
  });
  // Ajoute le contenu construit au bon endroit dans le document.
  recit.replaceChildren(...sections);

  // GSAP est facultatif : le récit doit rester lisible même sans ses extensions.
  // Déclare gsap pour conserver la valeur utilisée dans la suite de cette action.
  const gsap = window.gsap;
  // Déclare ScrollTrigger pour conserver la valeur utilisée dans la suite de cette action.
  const ScrollTrigger = window.ScrollTrigger;
  // Vérifie cette condition avant de déclencher le traitement correspondant.
  if (!gsap || !ScrollTrigger) {
    // Exécute cette fonction pour effectuer l’action prévue.
    console.warn("GSAP ou ScrollTrigger non chargé : les animations CSS restent disponibles.");
    // Renvoie ce résultat à la fonction ou à l’appelant.
    return;
  }

  // Exécute cette fonction pour effectuer l’action prévue.
  gsap.registerPlugin(ScrollTrigger);

  // matchMedia nettoie la configuration lorsque la préférence système change.
  // Les animations GSAP sont désactivées lorsque le mouvement est réduit.
  // Met à jour cette valeur pour l’utiliser dans la prochaine étape.
  gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
    // Répète l’action pour chaque élément concerné.
    chapters.forEach((chapter, index) => {
      // Déclare module pour conserver la valeur utilisée dans la suite de cette action.
      const module = chapterModules[chapter.numero];
      // Vérifie cette condition avant de déclencher le traitement correspondant.
      if (typeof module.animate === "function") {
        // Exécute cette fonction pour effectuer l’action prévue.
        module.animate(sections[index], chapter);
      }
    });
  });

  // Regroupe les chargements de médias d'une même frame en un seul recalcul.
  let refreshScheduled = false;
  const refresh = () => {
    if (refreshScheduled) return;
    refreshScheduled = true;
    window.requestAnimationFrame(() => {
      refreshScheduled = false;
      ScrollTrigger.refresh();
    });
  };
  // Répète l’action pour chaque élément concerné.
  recit.querySelectorAll("img").forEach((img) => {
    // Vérifie cette condition avant de déclencher le traitement correspondant.
    if (!img.complete) {
      // Enregistre l’action à exécuter lorsque cet événement survient.
      img.addEventListener("load", refresh, { once: true });
      // Enregistre l’action à exécuter lorsque cet événement survient.
      img.addEventListener("error", refresh, { once: true });
    }
  });
  // Répète l’action pour chaque élément concerné.
  recit.querySelectorAll("video").forEach((video) => {
    // Enregistre l’action à exécuter lorsque cet événement survient.
    video.addEventListener("loadedmetadata", refresh, { once: true });
  });
  // Vérifie cette condition avant de déclencher le traitement correspondant.
  if (document.fonts) document.fonts.ready.then(refresh);
  // Exécute cette fonction pour effectuer l’action prévue.
  refresh();
}

// Traite explicitement l’échec de cette opération asynchrone.
init().catch((error) => {
  // Exécute cette fonction pour effectuer l’action prévue.
  console.error("Échec de l'initialisation du récit :", error);
  // Insère le texte sans l’interpréter comme du HTML.
  recit.textContent = "Impossible de charger le récit. Consultez la console pour plus de détails.";
});
