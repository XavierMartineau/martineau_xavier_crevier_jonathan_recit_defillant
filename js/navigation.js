// ============================================================================
// navigation.js — Nav des chapitres + barre de progression
// S'initialise dès que main.js a injecté les chapitres dans #recit
// (les chapitres étant construits après un fetch, on ne peut PAS lire le DOM
// immédiatement : on attend l'injection via MutationObserver).
// ============================================================================

const recit = document.querySelector("#recit");
const chapterLinks = Array.from(document.querySelectorAll("[data-chapter-link]"));
const readingHeader = document.querySelector(".reading-header");

const currentChapter = document.querySelector("#chapter-current");
const currentChapterTitle = document.querySelector("#chapter-title");
const progressRow = document.querySelector(".reading-progress-row");
const progressBar = document.querySelector("#reading-progress");
const progressFill = progressBar?.querySelector(".reading-progress__fill");

let scheduled = false;
let chapters = [];

// ---------------------------------------------------------------------------
// Hauteur du header exposée en variable CSS (pour les ancres / offsets)
// ---------------------------------------------------------------------------
function updateReadingHeaderHeight() {
  if (!readingHeader) return;
  document.documentElement.style.setProperty(
    "--hauteur-navigation",
    `${readingHeader.getBoundingClientRect().height}px`,
  );
}

// ---------------------------------------------------------------------------
// Chapitre actif : celui qui traverse le milieu du viewport
// ---------------------------------------------------------------------------
function getActiveIndex() {
  const middle = window.innerHeight / 2;

  let index = chapters.findIndex((chapter) => {
    const b = chapter.getBoundingClientRect();
    return b.top <= middle && b.bottom > middle;
  });

  if (index === -1) {
    index =
      window.scrollY < chapters[0].offsetTop ? 0 : chapters.length - 1;
  }
  return index;
}

// ---------------------------------------------------------------------------
// Mise à jour unique : liens actifs + label + couleur + progression
// ---------------------------------------------------------------------------
function update() {
  scheduled = false;
  if (!chapters.length) return;

  const index = getActiveIndex();

  // 1. Lien actif dans la nav
  chapterLinks.forEach((link, i) => {
    if (i === index) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });

  // 2. Label du chapitre courant + couleur
  const link = chapterLinks[index];
  if (link) {
    if (currentChapter) currentChapter.textContent = String(index);
    if (currentChapterTitle) {
      currentChapterTitle.textContent =
        link.querySelector(".chapter-nav__label")?.textContent ?? "";
    }
    if (progressRow) {
      const color = getComputedStyle(link).getPropertyValue("--chapter-color");
      progressRow.style.setProperty("--chapter-color", color.trim());
    }
  }

  // 3. Barre de progression globale
  if (progressBar && progressFill) {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollable > 0
      ? Math.min(1, Math.max(0, window.scrollY / scrollable))
      : 0;

    progressBar.setAttribute("aria-valuenow", String(Math.round(progress * 100)));
    progressFill.style.setProperty("--reading-progress", String(progress));
  }
}

// Throttle : un seul calcul par frame d'animation
function scheduleUpdate() {
  if (!scheduled) {
    scheduled = true;
    window.requestAnimationFrame(update);
  }
}

// ---------------------------------------------------------------------------
// Initialisation — appelée quand les chapitres existent dans le DOM
// ---------------------------------------------------------------------------
function init() {
  chapters = Array.from(recit.querySelectorAll(":scope > .chapter"));

  if (!chapters.length || chapterLinks.length !== chapters.length) return false;

  // Hauteur du header (recalculée au resize)
  if (readingHeader) {
    if ("ResizeObserver" in window) {
      new ResizeObserver(updateReadingHeaderHeight).observe(readingHeader, {
        box: "border-box",
      });
    }
    updateReadingHeaderHeight();
  }

  window.addEventListener("scroll", scheduleUpdate, { passive: true });
  window.addEventListener("resize", () => {
    updateReadingHeaderHeight();
    scheduleUpdate();
  });
  window.addEventListener("load", scheduleUpdate, { once: true });
  update();
  return true;
}

// ---------------------------------------------------------------------------
// Attente de l'injection des chapitres par main.js
// ---------------------------------------------------------------------------
if (recit) {
  // Cas 1 : les chapitres sont déjà là (script rechargé, cache, etc.)
  if (!init()) {
    // Cas 2 : on attend que main.js les injecte
    const observer = new MutationObserver(() => {
      if (init()) observer.disconnect();
    });
    observer.observe(recit, { childList: true });
  }
}