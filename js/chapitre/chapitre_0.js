// ============================================================================
// chapitre_0.js — Prologue : vidéo de fond + titres + textes
// ============================================================================

export function createMedia(chapter) {
  // Premier média du chapitre : il contient la vidéo et sa vignette de secours.
  const m = chapter.medias[0];

  // Le conteneur couvre toute la scène et accueille la vidéo puis les blocs texte.
  const wrap = document.createElement("div");
  wrap.className = "imagesCh imagesCh00";

  wrap.innerHTML = `
    <video id="prologue-video" class="imageCh0001 layer-bg"
      autoplay loop muted playsinline preload="auto"
      poster="${m.poster}" role="img" aria-label="${m.alt}">
      ${m.srcWebm ? `<source src="${m.srcWebm}" type="video/webm" />` : ""}
      <source src="${m.src}" type="video/mp4" />
    </video>
    <div class="chapter-content contentCh00">
      <div class="prologue-titre">
        <h1 class="chapter-title Title00">${chapter.titre}</h1>
        <p>${chapter.texte[0]}</p>
      </div>
      <div class="prologue-textes">
        ${chapter.texte
          .slice(1)
          .map((t) => `<div class="prologue-texte"><p>${t}</p></div>`)
          .join("")}
      </div>
    </div>`;
  return wrap;
}

export function animate(section) {
  // Met la vidéo en pause hors écran pour économiser les ressources.
  const v = section.querySelector("video");
  if (v && window.ScrollTrigger) {
    window.ScrollTrigger.create({
      trigger: section,
      start: "top bottom",
      end: "bottom top",
      onToggle: (self) =>
        self.isActive
          ? v.play().catch((error) => console.warn("Lecture de la vidéo impossible :", error))
          : v.pause(),
    });
  }
}