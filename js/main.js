// ============================================================================
// main.js — Point d'entrée de l'application
// Chargement des chapitres depuis data/data.json, rendu HTML,
// animations par chapitre + animation globale au défilement (GSAP + ScrollTrigger)
// ============================================================================

// ----------------------------------------------------------------------------
// SECTION 1 : IMPORTS DES MODULES DE CHAPITRES
// Chaque fichier ch-XX.js expose createMedia() et/ou animate() pour son chapitre
// ----------------------------------------------------------------------------
import * as ch00 from "./chapitres/ch-00.js";
import * as ch01 from "./chapitres/ch-01.js";
import * as ch02 from "./chapitres/ch-02.js";
import * as ch03 from "./chapitres/ch-03.js";
import * as ch04 from "./chapitres/ch-04.js";
import * as ch05 from "./chapitres/ch-05.js";
import * as ch06 from "./chapitres/ch-06.js";

// ----------------------------------------------------------------------------
// SECTION 2 : IMPORTS DES LIBRAIRIES EXTERNES
// GSAP : moteur d'animation — ScrollTrigger : animations liées au défilement
// ----------------------------------------------------------------------------
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Enregistrement du plugin ScrollTrigger auprès de GSAP (obligatoire avant usage)
gsap.registerPlugin(ScrollTrigger);

// Tableau associant chaque chapitre (par index) à son module JS correspondant
// ⚠️ L'ordre doit correspondre exactement à celui des chapitres dans data.json
const chapterModules = [ch00, ch01, ch02, ch03, ch04, ch05, ch06];

// ----------------------------------------------------------------------------
// SECTION 3 : FONCTION FETCH — Chargement des données des chapitres
// Récupère data/data.json et retourne son contenu parsé en objet JS
// ----------------------------------------------------------------------------
async function loadChapters() {
  const response = await fetch("data/data.json");

  // Garde-fou : si le fichier est introuvable ou le serveur renvoie une erreur,
  // on lève une exception avec le code HTTP pour faciliter le débogage
  if (!response.ok) {
    throw new Error(`Impossible de charger data/data.json (${response.status})`);
  }

  return await response.json(); // Conversion du JSON brut en tableau JS
}

// ----------------------------------------------------------------------------
// SECTION 4 : FONCTION DE CRÉATION DU HTML D'UN CHAPITRE
// Construit le markup <section> d'un chapitre : titre, paragraphes, média spécifique
// ----------------------------------------------------------------------------
function createChapter(chapter, chapterModule) {
  // Transformation du tableau de textes du chapitre en une chaîne de balises <p>
  // Ex : ["phrase 1", "phrase 2"] → "<p>phrase 1</p><p>phrase 2</p>"
  const paragraphs = chapter.texte
    .map((paragraphe) => `<p>${paragraphe}</p>`)
    .join("");

  return `
    <section class="chapitre" id="${chapter.id}">
      <h2>${chapter.titre}</h2>
      ${paragraphs}
      ${
        chapterModule && chapterModule.createMedia
          ? chapterModule.createMedia(chapter)
          : ""
      }
    </section>
  `;
}

// ----------------------------------------------------------------------------
// SECTION 5 : FONCTION INIT — Orchestration générale
// 1) Chargement des données, 2) rendu HTML, 3) animations par chapitre,
// 4) animation globale au défilement
// ----------------------------------------------------------------------------
async function init() {
  // --- 5.1 : Chargement des données ---
  const chapters = await loadChapters();

  // --- 5.2 : Vérification console — numéro + titre de chaque chapitre ---
  chapters.forEach((chapter) => {
    console.log(chapter.id, chapter.titre);
  });

  // --- 5.3 : Injection du HTML dans le conteneur #recit ---
  // map() génère le markup de chaque chapitre, join("") les concatène
  const recit = document.querySelector("#recit");
  recit.innerHTML = chapters
    .map((chapter, index) => createChapter(chapter, chapterModules[index]))
    .join("");

  // --- 5.4 : Animations spécifiques à chaque chapitre ---
  // On récupère la section fraîchement injectée via son id,
  // puis on appelle animate() du module s'il existe
  chapters.forEach((chapter, index) => {
    const section = document.getElementById(chapter.id);
    if (
      chapterModules[index] &&
      typeof chapterModules[index].animate === "function"
    ) {
      chapterModules[index].animate(section, chapter);
    }
  });

  // --- 5.5 : Animation globale au défilement (GSAP + ScrollTrigger) ---
  // Pour CHAQUE section .chapitre : fade-in progressif de tous ses éléments
  document.querySelectorAll("#recit .chapitre").forEach((section) => {
    // Éléments cibles : titres, paragraphes, images, canvases et bulles d'image
    const elementsToAnimate = section.querySelectorAll(
      "h2, p, img, canvas, .image-bubble",
    );

    // fromTo : part de (opacity 0, y 40px, scale 0.95) → arrive à (visible, en place)
    // stagger : les éléments apparaissent les uns après les autres (décalage de 0.12s)
    gsap.fromTo(
      elementsToAnimate,
      {
        opacity: 0,
        y: 40,
        scale: 0.95,
      },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.8,
        stagger: 0.12,
        scrollTrigger: {
          trigger: section,             // La section sert de repère au déclencheur
          start: "top 80%",             // Démarre quand le haut de la section atteint 80% de la hauteur de l'écran
          toggleActions: "play none none reverse", // Play à l'entrée, reverse quand on remonte au-dessus
        },
      },
    );
  });
}

// ----------------------------------------------------------------------------
// SECTION 6 : LANCEMENT
// Point de départ de l'application
// ----------------------------------------------------------------------------
init();