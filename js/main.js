// js/main.js
import * as ch00 from "./chapitres/ch-00.js";
import * as ch01 from "./chapitres/ch-01.js";
import * as ch02 from "./chapitres/ch-02.js";
import * as ch03 from "./chapitres/ch-03.js";
import * as ch04 from "./chapitres/ch-04.js";
import * as ch05 from "./chapitres/ch-05.js";
import * as ch06 from "./chapitres/ch-06.js";

// Importation de GSAP et ScrollTrigger (assure-toi qu'ils sont installés ou chargés)
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const chapterModules = [ch00, ch01, ch02, ch03, ch04, ch05, ch06];

// Fonction pour simuler le chargement du JSON (ou fetch ton fichier .json ici)
async function loadChapters() {
  const response = await fetch("data/data.json");
  if (!response.ok) {
    throw new Error(`Impossible de charger data/data.json (${response.status})`);
  }
  return await response.json();
}

function createChapter(chapter, chapterModule) {
  // Transformation du tableau de textes en chaînes de balises <p>
  const paragraphs = chapter.texte
    .map((paragraphe) => `<p>${paragraphe}</p>`)
    .join("");

  return `
    <section class="chapitre" id="${chapter.id}">
      <h2>${chapter.titre}</h2>
      ${paragraphs}
      ${chapterModule ? chapterModule.createMedia(chapter) : ""}
    </section>
  `;
}

async function init() {
  const chapters = await loadChapters();

  const recit = document.querySelector("#recit");
  recit.innerHTML = chapters
    .map((chapter, index) => createChapter(chapter, chapterModules[index]))
    .join("");

  chapters.forEach((chapter, index) => {
    const section = document.getElementById(chapter.id);
    if (
      chapterModules[index] &&
      typeof chapterModules[index].animate === "function"
    ) {
      chapterModules[index].animate(section, chapter);
    }
  });

  // =========================================================================
  // ANIMATION GLOBALE AU DÉFILEMENT (GSAP + ScrollTrigger) POUR TOUS LES CHAPITRES
  // =========================================================================
  document.querySelectorAll("#recit .chapitre").forEach((section) => {
    const elementsToAnimate = section.querySelectorAll(
      "h2, p, img, canvas, .image-bubble",
    );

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
        stagger: 0.12, // Fait apparaître les éléments un par un avec un léger décalage
        scrollTrigger: {
          trigger: section,
          start: "top 80%", // Déclenche l'animation quand le haut de la section atteint 80% de l'écran
          toggleActions: "play none none reverse",
        },
      },
    );
  });
}

init();
