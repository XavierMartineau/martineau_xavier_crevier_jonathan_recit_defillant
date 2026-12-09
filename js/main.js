// ============================================================================
// Point d'entrée du récit
// Charge les données JSON, sélectionne le module de chaque chapitre, construit
// les sections du DOM, puis active les animations compatibles avec le scroll.
// ============================================================================

// Modules responsables de la structure et des animations propres à chaque chapitre.
import * as ch00 from "./chapitre/chapitre_0.js";
import * as ch01 from "./chapitre/chapitre_1.js";
import * as ch02 from "./chapitre/chapitre_2.js";
import * as ch03 from "./chapitre/chapitre_3.js";
import * as ch04 from "./chapitre/chapitre_4.js";
import * as ch05 from "./chapitre/chapitre_5.js";
import * as ch06 from "./chapitre/chapitre_6.js";

// Navigation séparée : elle observe #recit jusqu'à l'injection des sections.
import "./navigation.js";

// Tableau utilisé comme registre : l'index correspond au numéro du chapitre.
const chapterModules = [ch00, ch01, ch02, ch03, ch04, ch05, ch06];

// Conteneur principal dans lequel tous les chapitres seront insérés.
const recit = document.querySelector("#recit");

async function init() {
  // La source centrale du récit décrit l'ordre, les textes et les médias.
  const response = await fetch("data/data.json");
  if (!response.ok) {
    throw new Error(`Impossible de charger data/data.json (${response.status})`);
  }
  const chapters = await response.json();

  // Construire toutes les sections en mémoire limite les mises à jour successives du DOM.
  // Construction des sections avant toute animation ou écoute du défilement.
  const sections = chapters.map((chapter) => {
    const module = chapterModules[chapter.numero];
    if (!module) throw new Error(`Module manquant pour ${chapter.id}`);

    // Chaque classe ChaXX est reliée à sa feuille CSS spécifique.
    const section = document.createElement("section");
    section.className = `chapter Cha${String(chapter.numero).padStart(2, "0")}`;
    section.id = chapter.id;
    section.appendChild(module.createMedia(chapter));
    return section;
  });

  // Toutes les images sont chargées à la demande pour alléger la première vue.
  sections.forEach((section) => {
    section.querySelectorAll("img").forEach((img) => {
      img.loading = "lazy";
    });
  });
  recit.replaceChildren(...sections);

  // GSAP est facultatif : le récit doit rester lisible même sans ses extensions.
  const gsap = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;
  if (!gsap || !ScrollTrigger) {
    console.warn("GSAP ou ScrollTrigger non chargé : les animations CSS restent disponibles.");
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  // matchMedia nettoie la configuration lorsque la préférence système change.
  // Les animations GSAP sont désactivées lorsque le mouvement est réduit.
  gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
    chapters.forEach((chapter, index) => {
      const module = chapterModules[chapter.numero];
      if (typeof module.animate === "function") {
        module.animate(sections[index], chapter);
      }
    });
  });

  // Chaque chargement de média peut modifier la hauteur disponible ; on rafraîchit.
  const refresh = () => ScrollTrigger.refresh();
  recit.querySelectorAll("img").forEach((img) => {
    if (!img.complete) {
      img.addEventListener("load", refresh, { once: true });
      img.addEventListener("error", refresh, { once: true });
    }
  });
  recit.querySelectorAll("video").forEach((video) => {
    video.addEventListener("loadedmetadata", refresh, { once: true });
  });
  if (document.fonts) document.fonts.ready.then(refresh);
  refresh();
}

init().catch((error) => {
  console.error("Échec de l'initialisation du récit :", error);
  recit.textContent = "Impossible de charger le récit. Consultez la console pour plus de détails.";
});
