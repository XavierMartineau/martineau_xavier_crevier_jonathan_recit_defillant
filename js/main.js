import * as ch00 from "./chapitres/ch-00.js";
import * as ch01 from "./chapitres/ch-01.js";
import * as ch02 from "./chapitres/ch-02.js";
import * as ch03 from "./chapitres/ch-03.js";
import * as ch04 from "./chapitres/ch-04.js";
import * as ch05 from "./chapitres/ch-05.js";
import * as ch06 from "./chapitres/ch-06.js";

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
  section.insertAdjacentHTML("beforeend", chapterModule.createMedia(chapter));

  return section;
}

async function init() {
  const chapters = await loadChapters();

  const recit = document.querySelector("#recit");
  recit.innerHTML = chapters
    .map((chapter, index) => createChapter(chapter, chapterModules[index]).outerHTML)
    .join("");

  await import("./navigation.js");
}

init();
