<<<<<<< HEAD
=======
<<<<<<< Updated upstream
// ============================================================================
// main.js — Point d'entrée de l'application
// Chargement des chapitres depuis data/data.json, rendu HTML,
// animations par chapitre + animation globale au défilement (GSAP + ScrollTrigger)
// ============================================================================

// ----------------------------------------------------------------------------
// SECTION 1 : IMPORTS DES MODULES DE CHAPITRES
// Chaque fichier ch-XX.js expose createMedia() et/ou animate() pour son chapitre
// ----------------------------------------------------------------------------
>>>>>>> 5008756 (Push jo nouveau js)
import * as ch00 from "./chapitres/ch-00.js";
import * as ch01 from "./chapitres/ch-01.js";
import * as ch02 from "./chapitres/ch-02.js";
import * as ch03 from "./chapitres/ch-03.js";
import * as ch04 from "./chapitres/ch-04.js";
import * as ch05 from "./chapitres/ch-05.js";
import * as ch06 from "./chapitres/ch-06.js";
import { gsap } from "https://cdn.jsdelivr.net/npm/gsap@3.13.0/+esm";
import { ScrollTrigger } from "https://cdn.jsdelivr.net/npm/gsap@3.13.0/ScrollTrigger.js/+esm";

gsap.registerPlugin(ScrollTrigger);

const chapterModules = [ch00, ch01, ch02, ch03, ch04, ch05, ch06];

async function loadChapters() {
  const response = await fetch("data/data.json");
<<<<<<< HEAD
=======

  // Garde-fou : si le fichier est introuvable ou le serveur renvoie une erreur,
  // on lève une exception avec le code HTTP pour faciliter le débogage
=======
<<<<<<< HEAD
async function loadChapters() {
  const response = await fetch("data/data.json");
=======
// ============================================================================
// main.js — Point d'entrée de l'application
// Chargement des chapitres depuis data/data.json, rendu HTML,
// animations par chapitre + animation globale au défilement (GSAP + ScrollTrigger)
// ============================================================================

// ----------------------------------------------------------------------------
// SECTION 1 : IMPORTS DES MODULES DE CHAPITRES
// Chaque fichier expose createMedia() et animate() pour son chapitre
// ----------------------------------------------------------------------------
import * as ch00 from "./chapitre/chapitre_0.js";
import * as ch01 from "./chapitre/chapitre_1.js";
import * as ch02 from "./chapitre/chapitre_2.js";
import * as ch03 from "./chapitre/chapitre_3.js";
import * as ch04 from "./chapitre/chapitre_4.js";
import * as ch05 from "./chapitre/chapitre_5.js";
import * as ch06 from "./chapitre/chapitre_6.js";

// ----------------------------------------------------------------------------
// SECTION 2 : GSAP (chargé par <script> CDN dans index.html)
// ----------------------------------------------------------------------------
const gsap = window.gsap;
const ScrollTrigger = window.ScrollTrigger;

if (gsap && ScrollTrigger) {
  gsap.registerPlugin(ScrollTrigger);
}

// Ordre identique à celui des chapitres dans data.json
const chapterModules = [ch00, ch01, ch02, ch03, ch04, ch05, ch06];

// ----------------------------------------------------------------------------
// SECTION 3 : FETCH — Chargement des données des chapitres
// ----------------------------------------------------------------------------
async function loadChapters() {
  const response = await fetch("data/data.json");

>>>>>>> 7348be5 (Push jo nouveau js)
>>>>>>> Stashed changes
>>>>>>> 5008756 (Push jo nouveau js)
  if (!response.ok) {
    throw new Error(`Impossible de charger data/data.json (${response.status})`);
  }
<<<<<<< HEAD
  return await response.json();
=======
<<<<<<< Updated upstream

  return await response.json(); // Conversion du JSON brut en tableau JS
>>>>>>> 5008756 (Push jo nouveau js)
}

function createChapter(chapter, chapterModule) {
<<<<<<< HEAD
  const section = document.createElement("section");
  section.className = `chapter ${chapterModule.chapterClass}`;
  section.id = chapter.id;
=======
  // Transformation du tableau de textes du chapitre en une chaîne de balises <p>
  // Ex : ["phrase 1", "phrase 2"] → "<p>phrase 1</p><p>phrase 2</p>"
  const paragraphs = chapter.texte
    .map((paragraphe) => `<p>${paragraphe}</p>`)
=======
<<<<<<< HEAD
  return await response.json();
}

function createChapter(chapter) {
  const section = document.createElement("section");
  section.className = "chapter";
  section.id = chapter.id;

  const title = document.createElement("h2");
  title.textContent = chapter.titre;
  section.appendChild(title);
=======

  return await response.json();
}

// ----------------------------------------------------------------------------
// SECTION 4 : CRÉATION DU HTML D'UN CHAPITRE
// Accepte aussi bien une string qu'un Element renvoyé par createMedia()
// ----------------------------------------------------------------------------
function createChapter(chapter, chapterModule) {
  const section = document.createElement("section");
  section.className = `chapter Cha${String(chapter.numero).padStart(2, "0")}`;
  section.id = chapter.id;

  const body =
    chapterModule && typeof chapterModule.createMedia === "function"
      ? chapterModule.createMedia(chapter)
      : `<h2>${chapter.titre}</h2>${(chapter.texte || [])
          .map((p) => `<p>${p}</p>`)
          .join("")}`;

  if (typeof body === "string") section.innerHTML = body;
  else section.appendChild(body);
>>>>>>> 7348be5 (Push jo nouveau js)

  return section;
}

<<<<<<< HEAD
async function init() {
=======
// ----------------------------------------------------------------------------
// SECTION 4 bis : RAFRAÎCHISSEMENT DES TRIGGERS APRÈS CHARGEMENT DES MÉDIAS
// Les images/vidéos changent la hauteur de la page : sans refresh(), les
// points de départ/arrivée des ScrollTriggers sont calculés trop tôt et le
// scroll "dérape" (frames qui sautent, pins décalés, fonds figés).
// ----------------------------------------------------------------------------
function watchMediaLoadsAndRefresh() {
  if (!ScrollTrigger) return;

  const refresh = () => ScrollTrigger.refresh();

  // Images : refresh quand chacune a fini de charger (ou échoue)
  document
    .querySelectorAll("#recit img")
    .forEach((img) => {
      if (!img.complete) {
        img.addEventListener("load", refresh, { once: true });
        img.addEventListener("error", refresh, { once: true });
      }
    });

  // Vidéo du prologue : sa hauteur compte aussi
  document.querySelectorAll("#recit video").forEach((video) => {
    video.addEventListener("loadedmetadata", refresh, { once: true });
  });

  // Filet de sécurité : une fois toute la page (et ses médias) chargée
  window.addEventListener("load", refresh);

  // Et si des polices/webfonts redimensionnent le texte
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(refresh);
  }
}

// ----------------------------------------------------------------------------
// SECTION 5 : INIT — Orchestration générale
// ----------------------------------------------------------------------------
async function init() {
  // 5.1 : Chargement des données
>>>>>>> 7348be5 (Push jo nouveau js)
  const chapters = await loadChapters();
  console.log(createChapter(chapters[0]));

<<<<<<< HEAD
  const recit = document.querySelector("#recit");
  recit.innerHTML = chapters
    .map((chapter) => createChapter(chapter).outerHTML)
>>>>>>> Stashed changes
    .join("");
>>>>>>> 5008756 (Push jo nouveau js)

  const title = document.createElement("h2");
  title.className = "chapter-title chapter-heading";
  title.textContent = chapter.titre;
  section.appendChild(title);

  chapter.texte.forEach((text) => {
    const paragraph = document.createElement("p");
    paragraph.textContent = text;
    section.appendChild(paragraph);
  });

  section.insertAdjacentHTML("beforeend", chapterModule.createMedia(chapter));

  return section;
}

async function init() {
  const chapters = await loadChapters();

  chapters.forEach((chapter) => {
    console.log(chapter.id, chapter.titre);
  });

  const recit = document.querySelector("#recit");
  recit.innerHTML = chapters
    .map(
      (chapter, index) =>
        createChapter(chapter, chapterModules[index]).outerHTML,
    )
    .join("");

  chapters.forEach((chapter, index) => {
    const chapterModule = chapterModules[index];
    if (typeof chapterModule.animate === "function") {
      chapterModule.animate(document.getElementById(chapter.id), chapter);
    }
  });

  gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
    document.querySelectorAll("#recit .chapter").forEach((section) => {
      const elementsToAnimate = section.querySelectorAll(
        "h2, p, img, canvas, .image-bubble",
      );

      gsap.fromTo(
        elementsToAnimate,
        { opacity: 0, y: 40, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          stagger: 0.12,
          scrollTrigger: {
            trigger: section,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        },
      );
    });
  });

  ScrollTrigger.refresh();
  await import("./navigation.js");
}

init();
=======
  // 5.2 : Vérification console
  chapters.forEach((chapter) => {
    console.log(chapter.id, chapter.titre);
  });

  // 5.3 : Injection du HTML dans #recit
  // Un try/catch par chapitre : si un asset manque, les autres s'affichent
  const recit = document.querySelector("#recit");
  chapters.forEach((chapter, index) => {
    try {
      recit.appendChild(createChapter(chapter, chapterModules[index]));
    } catch (err) {
      console.error(`Erreur lors de la construction de ${chapter.id} :`, err);
      // Repli minimal : le texte du chapitre reste lisible
      const fallback = document.createElement("section");
      fallback.className = `chapter Cha${String(chapter.numero).padStart(2, "0")}`;
      fallback.id = chapter.id;
      fallback.innerHTML = `<h2>${chapter.titre}</h2>${(chapter.texte || [])
        .map((p) => `<p>${p}</p>`)
        .join("")}`;
      recit.appendChild(fallback);
    }
  });

  // 5.4 : Animations spécifiques à chaque chapitre
  // IMPORTANT : à faire AVANT l'animation globale — les triggers épinglés
  // (frames du chapitre 1, Malorian du chapitre 5) doivent exister d'abord.
  if (gsap && ScrollTrigger) {
    chapters.forEach((chapter, index) => {
      const section = document.getElementById(chapter.id);
      const mod = chapterModules[index];
      if (mod && typeof mod.animate === "function") {
        try {
          mod.animate(section, chapter);
        } catch (err) {
          console.error(`Animation de ${chapter.id} en échec :`, err);
        }
      }
    });
  }

  // 5.5 : Animation globale au défilement — uniquement si GSAP est disponible
  if (gsap && ScrollTrigger) {
    document.querySelectorAll("#recit .chapter").forEach((section) => {
      // On exclut :
      //  - .scroll-frame : frames des animations pilotées au scroll
      //  - .scroll-anim  : le conteneur épinglé lui-même (pin)
      //  - .layer-bg     : la vidéo de fond du prologue
      //  - .fondChXX     : les fonds en parallaxe gérés par les modules
      const elementsToAnimate = section.querySelectorAll(
        [
          "h2",
          "p",
          "img:not(.scroll-frame):not(.fondCh00):not(.fondCh02):not(.fondCh03):not(.fondCh04):not(.fondCh06)",
          "canvas",
          ".image-bubble",
        ].join(", "),
      );

      gsap.fromTo(
        elementsToAnimate,
        { opacity: 0, y: 40, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8,
          stagger: 0.12,
          scrollTrigger: {
            trigger: section,
            start: "top 80%",
            toggleActions: "play none none reverse",
          },
        },
      );
    });

    // 5.6 : Refresh après chargement des médias (voir Section 4 bis)
    watchMediaLoadsAndRefresh();
  } else {
    console.warn(
      "GSAP non chargé : l'animation au défilement est désactivée (le contenu reste visible).",
    );
  }
}

// ----------------------------------------------------------------------------
// SECTION 6 : LANCEMENT
// ----------------------------------------------------------------------------
init().catch((err) => {
  console.error("Échec de l'initialisation :", err);
});
>>>>>>> 7348be5 (Push jo nouveau js)
