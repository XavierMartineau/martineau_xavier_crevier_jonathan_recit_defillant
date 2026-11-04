// js/main.js
import * as ch00 from "./chapitres/ch-00.js";
import * as ch01 from "./chapitres/ch-01.js";
import * as ch02 from "./chapitres/ch-02.js";
import * as ch03 from "./chapitres/ch-03.js";
import * as ch04 from "./chapitres/ch-04.js";
import * as ch05 from "./chapitres/ch-05.js";
import * as ch06 from "./chapitres/ch-06.js";

const chapterModules = [ch00, ch01, ch02, ch03, ch04, ch05, ch06];

// Fonction pour simuler le chargement du JSON (ou fetch ton fichier .json ici)
async function loadChapters() {
  const response = await fetch("chemin/vers/ton/fichier.json");
  return await response.json();
}

function createChapter(chapter, chapterModule) {
  // Transformation du tableau de textes en chaînes de balises <p>
  const paragraphs = chapter.texte
    .map(paragraphe => `<p>${paragraphe}</p>`)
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
    if (chapterModules[index] && typeof chapterModules[index].animate === "function") {
      chapterModules[index].animate(section, chapter);
    }
  });
}

init();
