// ============================================================================
// navigation.js — Nav des chapitres + barre de progression
// S'initialise dès que main.js a injecté les chapitres dans #recit
// (les chapitres étant construits après un fetch, on ne peut PAS lire le DOM
// immédiatement : on attend l'injection via MutationObserver).
// ============================================================================

// Déclare recit pour conserver la valeur utilisée dans la suite de cette action.
const recit = document.querySelector("#recit");
// Déclare chapterLinks pour conserver la valeur utilisée dans la suite de cette action.
const chapterLinks = Array.from(document.querySelectorAll("[data-chapter-link]"));
// Déclare chapterNav pour conserver la valeur utilisée dans la suite de cette action.
const chapterNav = document.querySelector(".chapter-nav");
// Déclare chapterNavToggle pour conserver la valeur utilisée dans la suite de cette action.
const chapterNavToggle = document.querySelector(".chapter-nav__toggle");
// Déclare readingHeader pour conserver la valeur utilisée dans la suite de cette action.
const readingHeader = document.querySelector(".reading-header");

// Déclare currentChapter pour conserver la valeur utilisée dans la suite de cette action.
const currentChapter = document.querySelector("#chapter-current");
// Déclare currentChapterTitle pour conserver la valeur utilisée dans la suite de cette action.
const currentChapterTitle = document.querySelector("#chapter-title");
// Déclare progressRow pour conserver la valeur utilisée dans la suite de cette action.
const progressRow = document.querySelector(".reading-progress-row");
// Déclare progressBar pour conserver la valeur utilisée dans la suite de cette action.
const progressBar = document.querySelector("#reading-progress");
// Déclare progressFill pour conserver la valeur utilisée dans la suite de cette action.
const progressFill = progressBar?.querySelector(".reading-progress__fill");

// Déclare scheduled pour conserver la valeur utilisée dans la suite de cette action.
let scheduled = false;
// Déclare chapters pour conserver la valeur utilisée dans la suite de cette action.
let chapters = [];
let activeIndex = -1;

// Définit la fonction setChapterMenuOpen pour isoler cette étape du récit.
function setChapterMenuOpen(isOpen) {
  // Vérifie cette condition avant de déclencher le traitement correspondant.
  if (!chapterNav || !chapterNavToggle) return;

  // La classe pilote l'affichage CSS ; les attributs ARIA annoncent le même état.
  // Exécute cette fonction pour effectuer l’action prévue.
  chapterNav.classList.toggle("is-open", isOpen);
  // Met à jour cet attribut pour refléter l’état du contrôle.
  chapterNavToggle.setAttribute("aria-expanded", String(isOpen));
  // Met à jour cet attribut pour refléter l’état du contrôle.
  chapterNavToggle.setAttribute(
    "aria-label",
    isOpen ? "Fermer les chapitres" : "Ouvrir les chapitres",
  );
}

// ---------------------------------------------------------------------------
// Hauteur du header exposée en variable CSS (pour les ancres / offsets)
// ---------------------------------------------------------------------------
// Définit la fonction updateReadingHeaderHeight pour isoler cette étape du récit.
function updateReadingHeaderHeight() {
  // Vérifie cette condition avant de déclencher le traitement correspondant.
  if (!readingHeader) return;
  // Met à jour cette propriété CSS pour synchroniser l’apparence.
  document.documentElement.style.setProperty(
    "--hauteur-navigation",
    `${readingHeader.getBoundingClientRect().height}px`,
  );
}

// ---------------------------------------------------------------------------
// Chapitre actif : celui qui traverse le milieu du viewport
// ---------------------------------------------------------------------------
// Définit la fonction getActiveIndex pour isoler cette étape du récit.
function getActiveIndex() {
  // Déclare middle pour conserver la valeur utilisée dans la suite de cette action.
  const middle = window.innerHeight / 2;

  // Le chapitre actif est celui qui traverse la ligne médiane du viewport.
  // Déclare index pour conserver la valeur utilisée dans la suite de cette action.
  let index = chapters.findIndex((chapter) => {
    // Déclare b pour conserver la valeur utilisée dans la suite de cette action.
    const b = chapter.getBoundingClientRect();
    // Renvoie ce résultat à la fonction ou à l’appelant.
    return b.top <= middle && b.bottom > middle;
  });

  // Vérifie cette condition avant de déclencher le traitement correspondant.
  if (index === -1) {
    // En dehors des sections (avant la première ou après la dernière), choisir
    // la section la plus proche évite de laisser un index sans correspondance.
    // Met à jour cette valeur pour l’utiliser dans la prochaine étape.
    index =
      // Effectue cette étape du traitement du récit.
      window.scrollY < chapters[0].offsetTop ? 0 : chapters.length - 1;
  }
  // Renvoie ce résultat à la fonction ou à l’appelant.
  return index;
}

// ---------------------------------------------------------------------------
// Mise à jour unique : liens actifs + label + couleur + progression
// ---------------------------------------------------------------------------
// Définit la fonction update pour isoler cette étape du récit.
function update() {
  // Met à jour cette valeur pour l’utiliser dans la prochaine étape.
  scheduled = false;
  // Vérifie cette condition avant de déclencher le traitement correspondant.
  if (!chapters.length) return;

  // Déclare index pour conserver la valeur utilisée dans la suite de cette action.
  const index = getActiveIndex();

  // Lire les dimensions avant de modifier le DOM évite un recalcul de mise en page.
  const scrollable = progressBar && progressFill
    ? document.documentElement.scrollHeight - window.innerHeight
    : 0;

  // 1. Lien actif dans la nav
  // Répète l’action pour chaque élément concerné.
  if (index !== activeIndex) {
    // Le numéro, le titre et la couleur ne changent qu'au passage d'un chapitre.
    const link = chapterLinks[index];
    const title = link?.querySelector(".chapter-nav__label")?.textContent ?? "";
    const color = link && progressRow
      ? getComputedStyle(link).getPropertyValue("--chapter-color").trim()
      : "";

    chapterLinks.forEach((chapterLink, i) => {
      if (i === index) chapterLink.setAttribute("aria-current", "location");
      else chapterLink.removeAttribute("aria-current");
    });

    if (link) {
      if (currentChapter) currentChapter.textContent = String(index);
      if (currentChapterTitle) currentChapterTitle.textContent = title;
      if (progressRow) progressRow.style.setProperty("--chapter-color", color);
    }
    activeIndex = index;
  }

  // 3. Barre de progression globale
  // Vérifie cette condition avant de déclencher le traitement correspondant.
  if (progressBar && progressFill) {
    // Déclare progress pour conserver la valeur utilisée dans la suite de cette action.
    const progress = scrollable > 0
      ? Math.min(1, Math.max(0, window.scrollY / scrollable))
      : 0;

    // Met à jour cet attribut pour refléter l’état du contrôle.
    progressBar.setAttribute("aria-valuenow", String(Math.round(progress * 100)));
    // Met à jour cette propriété CSS pour synchroniser l’apparence.
    progressFill.style.setProperty("--reading-progress", String(progress));
  }
}

// Throttle : un seul calcul par frame d'animation
// Définit la fonction scheduleUpdate pour isoler cette étape du récit.
function scheduleUpdate() {
  // Vérifie cette condition avant de déclencher le traitement correspondant.
  if (!scheduled) {
    // Met à jour cette valeur pour l’utiliser dans la prochaine étape.
    scheduled = true;
    // Exécute cette fonction pour effectuer l’action prévue.
    window.requestAnimationFrame(update);
  }
}

// Définit la fonction handleChapterNavigationKeydown pour isoler cette étape du récit.
function handleChapterNavigationKeydown(event) {
  // Échap ferme le menu mobile et rend le focus à son bouton d'ouverture.
  // Vérifie cette condition avant de déclencher le traitement correspondant.
  if (
    // Met à jour cette valeur pour l’utiliser dans la prochaine étape.
    event.key === "Escape" &&
    // Met à jour cette valeur pour l’utiliser dans la prochaine étape.
    chapterNavToggle?.getAttribute("aria-expanded") === "true"
  ) {
    // Exécute cette fonction pour effectuer l’action prévue.
    event.preventDefault();
    // Exécute cette fonction pour effectuer l’action prévue.
    setChapterMenuOpen(false);
    // Déplace le focus clavier vers le contrôle attendu.
    chapterNavToggle.focus();
    // Renvoie ce résultat à la fonction ou à l’appelant.
    return;
  }

  // Déclare currentIndex pour conserver la valeur utilisée dans la suite de cette action.
  const currentIndex = chapterLinks.indexOf(document.activeElement);
  // Vérifie cette condition avant de déclencher le traitement correspondant.
  if (
    currentIndex === -1 ||
    // Effectue cette étape du traitement du récit.
    event.altKey ||
    // Effectue cette étape du traitement du récit.
    event.ctrlKey ||
    // Effectue cette étape du traitement du récit.
    event.metaKey
  ) {
    // Renvoie ce résultat à la fonction ou à l’appelant.
    return;
  }

  // Déclare direction pour conserver la valeur utilisée dans la suite de cette action.
  const direction =
    // Met à jour cette valeur pour l’utiliser dans la prochaine étape.
    window.getComputedStyle(chapterNav).direction === "rtl" ? -1 : 1;
  // Déclare nextIndex pour conserver la valeur utilisée dans la suite de cette action.
  let nextIndex;

  // Sélectionne le traitement correspondant à cette touche ou à cette valeur.
  switch (event.key) {
    // Sélectionne le traitement correspondant à cette touche ou à cette valeur.
    case "ArrowRight":
      // Met à jour cette valeur pour l’utiliser dans la prochaine étape.
      nextIndex = currentIndex + direction;
      // Arrête le traitement du cas courant.
      break;
    // Sélectionne le traitement correspondant à cette touche ou à cette valeur.
    case "ArrowLeft":
      // Met à jour cette valeur pour l’utiliser dans la prochaine étape.
      nextIndex = currentIndex - direction;
      // Arrête le traitement du cas courant.
      break;
    // Sélectionne le traitement correspondant à cette touche ou à cette valeur.
    case "Home":
      // Met à jour cette valeur pour l’utiliser dans la prochaine étape.
      nextIndex = 0;
      // Arrête le traitement du cas courant.
      break;
    // Sélectionne le traitement correspondant à cette touche ou à cette valeur.
    case "End":
      // Met à jour cette valeur pour l’utiliser dans la prochaine étape.
      nextIndex = chapterLinks.length - 1;
      // Arrête le traitement du cas courant.
      break;
    default:
      // Renvoie ce résultat à la fonction ou à l’appelant.
      return;
  }

  // Vérifie cette condition avant de déclencher le traitement correspondant.
  if (nextIndex < 0 || nextIndex >= chapterLinks.length) return;

  // Exécute cette fonction pour effectuer l’action prévue.
  event.preventDefault();
  chapterLinks[nextIndex].focus();
}

// Enregistre l’action à exécuter lorsque cet événement survient.
chapterNav?.addEventListener("keydown", handleChapterNavigationKeydown);

// Enregistre l’action à exécuter lorsque cet événement survient.
chapterNavToggle?.addEventListener("click", () => {
  // Déclare isOpen pour conserver la valeur utilisée dans la suite de cette action.
  const isOpen = chapterNavToggle.getAttribute("aria-expanded") === "true";
  // Exécute cette fonction pour effectuer l’action prévue.
  setChapterMenuOpen(!isOpen);
});

let scrollAnimationId = 0;

const stopScrollAnimation = () => {
  cancelAnimationFrame(scrollAnimationId);
  scrollAnimationId = 0;
  document.documentElement.style.scrollBehavior = "";
};

["wheel", "touchstart", "keydown", "pointerdown"].forEach((type) =>
  window.addEventListener(type, stopScrollAnimation, { passive: true }),
);

function scrollToChapter(target) {
  stopScrollAnimation();
  const html = document.documentElement;
  const getTop = () => target.getBoundingClientRect().top + window.scrollY;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const start = window.scrollY;
  const distance = getTop() - start;
  const duration = Math.min(4000, Math.max(800, Math.abs(distance) / 40));

  if (reduced || Math.abs(distance) < 2) {
    window.scrollTo({ top: getTop(), behavior: "instant" });
    update();
    return;
  }

  const previousBehavior = "";
  html.style.scrollBehavior = "auto";
  const startTime = performance.now();
  const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

  const step = (now) => {
    const progress = Math.min(1, (now - startTime) / duration);
    const destination = getTop();
    window.scrollTo(0, start + (destination - start) * ease(progress));
    update();
    if (progress < 1 && scrollAnimationId) {
      scrollAnimationId = requestAnimationFrame(step);
    } else {
      if (progress >= 1) window.scrollTo(0, getTop());
      html.style.scrollBehavior = previousBehavior;
      scrollAnimationId = 0;
      update();
    }
  };
  scrollAnimationId = requestAnimationFrame(step);
}

// Enregistre l’action à exécuter lorsque cet événement survient.
chapterNav?.addEventListener("click", (event) => {
  // Déclare chapterLink pour conserver la valeur utilisée dans la suite de cette action.
  const chapterLink =
    // Effectue cette étape du traitement du récit.
    event.target instanceof Element
      ? event.target.closest("[data-chapter-link]")
      : null;

  // Vérifie cette condition avant de déclencher le traitement correspondant.
  if (!chapterLink) return;

  // Le défilement natif est souvent interrompu sur de très longues distances :
  // on anime nous-mêmes le défilement jusqu’au chapitre.
  const target = document.getElementById(chapterLink.hash.slice(1));
  if (target && !event.defaultPrevented) {
    event.preventDefault();
    history.replaceState(null, "", chapterLink.hash);
    scrollToChapter(target);
  }

  // Exécute cette fonction pour effectuer l’action prévue.
  setChapterMenuOpen(false);
  // Vérifie cette condition avant de déclencher le traitement correspondant.
  if (window.matchMedia("(max-width: 48rem)").matches) {
    // Déplace le focus clavier vers le contrôle attendu.
    window.setTimeout(() => chapterNavToggle?.focus(), 0);
  }
});

// Enregistre l’action à exécuter lorsque cet événement survient.
document.addEventListener("click", (event) => {
  // Vérifie cette condition avant de déclencher le traitement correspondant.
  if (
    // Met à jour cette valeur pour l’utiliser dans la prochaine étape.
    chapterNavToggle?.getAttribute("aria-expanded") === "true" &&
    !chapterNav?.contains(event.target)
  ) {
    // Exécute cette fonction pour effectuer l’action prévue.
    setChapterMenuOpen(false);
  }
});

// Enregistre l’action à exécuter lorsque cet événement survient.
window.addEventListener("resize", () => {
  // Vérifie cette condition avant de déclencher le traitement correspondant.
  if (!window.matchMedia("(max-width: 48rem)").matches) {
    // Exécute cette fonction pour effectuer l’action prévue.
    setChapterMenuOpen(false);
  }
});

// ---------------------------------------------------------------------------
// Initialisation — appelée quand les chapitres existent dans le DOM
// ---------------------------------------------------------------------------
// Définit la fonction init pour isoler cette étape du récit.
function init() {
  // Met à jour cette valeur pour l’utiliser dans la prochaine étape.
  chapters = Array.from(recit.querySelectorAll(":scope > .chapter"));

  // Vérifie cette condition avant de déclencher le traitement correspondant.
  if (!chapters.length || chapterLinks.length !== chapters.length) return false;

  // Hauteur du header (recalculée au resize)
  // Vérifie cette condition avant de déclencher le traitement correspondant.
  if (readingHeader) {
    // Vérifie cette condition avant de déclencher le traitement correspondant.
    if ("ResizeObserver" in window) {
      new ResizeObserver(updateReadingHeaderHeight).observe(readingHeader, {
        box: "border-box",
      });
    }
    // Exécute cette fonction pour effectuer l’action prévue.
    updateReadingHeaderHeight();
  }

  // Enregistre l’action à exécuter lorsque cet événement survient.
  window.addEventListener("scroll", scheduleUpdate, { passive: true });
  // Enregistre l’action à exécuter lorsque cet événement survient.
  window.addEventListener("resize", () => {
    // Exécute cette fonction pour effectuer l’action prévue.
    updateReadingHeaderHeight();
    // Exécute cette fonction pour effectuer l’action prévue.
    scheduleUpdate();
  });
  // Enregistre l’action à exécuter lorsque cet événement survient.
  window.addEventListener("load", scheduleUpdate, { once: true });
  // Un changement de hauteur des chapitres (médias, préférence de mouvement) décale
  // les positions sans déclencher de scroll : on resynchronise alors la navigation.
  if ("ResizeObserver" in window) {
    new ResizeObserver(scheduleUpdate).observe(recit);
  }
  // Exécute cette fonction pour effectuer l’action prévue.
  update();
  // Renvoie ce résultat à la fonction ou à l’appelant.
  return true;
}

// ---------------------------------------------------------------------------
// Attente de l'injection des chapitres par main.js
// ---------------------------------------------------------------------------
// Vérifie cette condition avant de déclencher le traitement correspondant.
if (recit) {
  // Cas 1 : les chapitres sont déjà là (script rechargé, cache, etc.)
  // Vérifie cette condition avant de déclencher le traitement correspondant.
  if (!init()) {
    // Cas 2 : on attend que main.js les injecte
    // Déclare observer pour conserver la valeur utilisée dans la suite de cette action.
    const observer = new MutationObserver(() => {
      // Dès que les liens et les sections correspondent, l'observation devient inutile.
      // Vérifie cette condition avant de déclencher le traitement correspondant.
      if (init()) observer.disconnect();
    });
    // Commence à observer les changements nécessaires à l’initialisation.
    observer.observe(recit, { childList: true });
  }
}
