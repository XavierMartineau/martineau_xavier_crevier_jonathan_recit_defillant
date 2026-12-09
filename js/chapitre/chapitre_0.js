// ============================================================================
// chapitre_0.js — Prologue : vidéo de fond + titres + textes
// ============================================================================

// Définit la fonction createMedia pour isoler cette étape du récit.
export function createMedia(chapter) {
  // Les médias du prologue sont décrits dans data.json ; on utilise ici
  // le premier élément, qui fournit la vidéo, son affiche et son texte alternatif.
  // Déclare m pour conserver la valeur utilisée dans la suite de cette action.
  const m = chapter.medias[0];

  // Le conteneur de scène sert de repère aux styles du chapitre 00.
  // Déclare wrap pour conserver la valeur utilisée dans la suite de cette action.
  const wrap = document.createElement("div");
  // Associe les classes CSS qui définissent l’apparence de cet élément.
  wrap.className = "imagesCh imagesCh00";

  // La vidéo est muette et intégrée à la page pour autoriser la lecture automatique.
  // La version WebM est préférée si elle existe ; le MP4 reste le repli compatible.
  // Met à jour cette valeur pour l’utiliser dans la prochaine étape.
  wrap.innerHTML = `
    <video id="prologue-video" class="imageCh0001 layer-bg"
      autoplay loop muted playsinline preload="auto"
      // Met à jour cette valeur pour l’utiliser dans la prochaine étape.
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
        <!-- La première phrase est déjà affichée avec le titre ; les suivantes défilent. -->
        ${chapter.texte
          .slice(1)
          .map((t) => `<div class="prologue-texte"><p>${t}</p></div>`)
          .join("")}
      </div>
    </div>`;
  // Renvoie ce résultat à la fonction ou à l’appelant.
  return wrap;
}

// Définit la fonction animate pour isoler cette étape du récit.
export function animate(section) {
  // ScrollTrigger ne contrôle la vidéo que lorsqu'il est disponible.
  // La lecture est suspendue hors écran afin d'éviter un décodage inutile.
  // Déclare v pour conserver la valeur utilisée dans la suite de cette action.
  const v = section.querySelector("video");
  // Vérifie cette condition avant de déclencher le traitement correspondant.
  if (v && window.ScrollTrigger) {
    // Crée le suivi qui synchronise cette action avec le défilement.
    window.ScrollTrigger.create({
      trigger: section,
      start: "top bottom",
      end: "bottom top",
      onToggle: (self) =>
        // Effectue cette étape du traitement du récit.
        self.isActive
          ? v.play().catch((error) => console.warn("Lecture de la vidéo impossible :", error))
          : v.pause(),
    });
  }
}
