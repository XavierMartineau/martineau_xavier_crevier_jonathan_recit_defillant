import * as ch00 from "./chapitre/chapitre_0.js";
import * as ch01 from "./chapitre/chapitre_1.js";
import * as ch02 from "./chapitre/chapitre_2.js";
import * as ch03 from "./chapitre/chapitre_3.js";
import * as ch04 from "./chapitre/chapitre_4.js";
import * as ch05 from "./chapitre/chapitre_5.js";
import * as ch06 from "./chapitre/chapitre_6.js";
import "./navigation.js";

const chapterModules = [ch00, ch01, ch02, ch03, ch04, ch05, ch06];
const recit = document.querySelector("#recit");

async function init() {
  const response = await fetch("data/data.json");
  if (!response.ok) {
    throw new Error(`Impossible de charger data/data.json (${response.status})`);
  }
  const chapters = await response.json();

  const sections = chapters.map((chapter) => {
    const module = chapterModules[chapter.numero];
    if (!module) throw new Error(`Module manquant pour ${chapter.id}`);

    const section = document.createElement("section");
    section.className = `chapter Cha${String(chapter.numero).padStart(2, "0")}`;
    section.id = chapter.id;
    section.appendChild(module.createMedia(chapter));
    return section;
  });
  sections.forEach((section) => {
    section.querySelectorAll("img").forEach((img) => {
      img.loading = "lazy";
    });
  });
  recit.replaceChildren(...sections);

  const gsap = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;
  if (!gsap || !ScrollTrigger) {
    console.warn("GSAP ou ScrollTrigger non chargé : les animations CSS restent disponibles.");
    return;
  }

  gsap.registerPlugin(ScrollTrigger);
  gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
    chapters.forEach((chapter, index) => {
      const module = chapterModules[chapter.numero];
      if (typeof module.animate === "function") {
        module.animate(sections[index], chapter);
      }
    });
  });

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
