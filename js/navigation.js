// ============================================================================
// navigation.js — Nav des chapitres + barre de progression
// S'initialise dès que main.js a injecté les chapitres dans #recit
// (les chapitres étant construits après un fetch, on ne peut PAS lire le DOM
// immédiatement : on attend l'injection via MutationObserver).
// ============================================================================

const recit = document.querySelector("#recit");
const chapterLinks = Array.from(document.querySelectorAll("[data-chapter-link]"));
const chapterNav = document.querySelector(".chapter-nav");
const chapterNavToggle = document.querySelector(".chapter-nav__toggle");
const readingHeader = document.querySelector(".reading-header");

const currentChapter = document.querySelector("#chapter-current");
const currentChapterTitle = document.querySelector("#chapter-title");
const progressRow = document.querySelector(".reading-progress-row");
const progressBar = document.querySelector("#reading-progress");
const progressFill = progressBar?.querySelector(".reading-progress__fill");

let scheduled = false;
let chapters = [];

function setChapterMenuOpen(isOpen) {
  if (!chapterNav || !chapterNavToggle) return;

  // La classe pilote l'affichage CSS ; les attributs ARIA annoncent le même état.
  chapterNav.classList.toggle("is-open", isOpen);
  chapterNavToggle.setAttribute("aria-expanded", String(isOpen));
  chapterNavToggle.setAttribute(
    "aria-label",
    isOpen ? "Fermer les chapitres" : "Ouvrir les chapitres",
  );
}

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

  // Le chapitre actif est celui qui traverse la ligne médiane du viewport.
  let index = chapters.findIndex((chapter) => {
    const b = chapter.getBoundingClientRect();
    return b.top <= middle && b.bottom > middle;
  });

  if (index === -1) {
    // En dehors des sections (avant la première ou après la dernière), choisir
    // la section la plus proche évite de laisser un index sans correspondance.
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

function handleChapterNavigationKeydown(event) {
  // Échap ferme le menu mobile et rend le focus à son bouton d'ouverture.
  if (
    event.key === "Escape" &&
    chapterNavToggle?.getAttribute("aria-expanded") === "true"
  ) {
    event.preventDefault();
    setChapterMenuOpen(false);
    chapterNavToggle.focus();
    return;
  }

  const currentIndex = chapterLinks.indexOf(document.activeElement);
  if (
    currentIndex === -1 ||
    event.altKey ||
    event.ctrlKey ||
    event.metaKey
  ) {
    return;
  }

  const direction =
    window.getComputedStyle(chapterNav).direction === "rtl" ? -1 : 1;
  let nextIndex;

  switch (event.key) {
    case "ArrowRight":
      nextIndex = currentIndex + direction;
      break;
    case "ArrowLeft":
      nextIndex = currentIndex - direction;
      break;
    case "Home":
      nextIndex = 0;
      break;
    case "End":
      nextIndex = chapterLinks.length - 1;
      break;
    default:
      return;
  }

  if (nextIndex < 0 || nextIndex >= chapterLinks.length) return;

  event.preventDefault();
  chapterLinks[nextIndex].focus();
}

chapterNav?.addEventListener("keydown", handleChapterNavigationKeydown);

chapterNavToggle?.addEventListener("click", () => {
  const isOpen = chapterNavToggle.getAttribute("aria-expanded") === "true";
  setChapterMenuOpen(!isOpen);
});

chapterNav?.addEventListener("click", (event) => {
  const chapterLink =
    event.target instanceof Element
      ? event.target.closest("[data-chapter-link]")
      : null;

  if (!chapterLink) return;

  setChapterMenuOpen(false);
  if (window.matchMedia("(max-width: 48rem)").matches) {
    window.setTimeout(() => chapterNavToggle?.focus(), 0);
  }
});

document.addEventListener("click", (event) => {
  if (
    chapterNavToggle?.getAttribute("aria-expanded") === "true" &&
    !chapterNav?.contains(event.target)
  ) {
    setChapterMenuOpen(false);
  }
});

window.addEventListener("resize", () => {
  if (!window.matchMedia("(max-width: 48rem)").matches) {
    setChapterMenuOpen(false);
  }
});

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
      // Dès que les liens et les sections correspondent, l'observation devient inutile.
      if (init()) observer.disconnect();
    });
    observer.observe(recit, { childList: true });
  }
}