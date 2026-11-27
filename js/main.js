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
  if (!response.ok) {
    throw new Error(`Impossible de charger data/data.json (${response.status})`);
  }
  return await response.json();
}

function createChapter(chapter, chapterModule) {
  const section = document.createElement("section");
  section.className = `chapter ${chapterModule.chapterClass}`;
  section.id = chapter.id;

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
