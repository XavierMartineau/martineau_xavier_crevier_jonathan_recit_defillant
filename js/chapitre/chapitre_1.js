// ============================================================================
// chapitre_1.js — Fond + animation de Johnny pilotée au scroll
// ============================================================================

function blocTexte(classe, titre, paragraphes) {
  // Centralise la création des panneaux narratifs du chapitre.
  // textContent est utilisé pour traiter les données comme du texte, pas comme du HTML.
  const div = document.createElement("div");
  div.className = classe;
  if (titre) {
    const h2 = document.createElement("h2");
    h2.className = "chapter-title Title01";
    h2.textContent = titre;
    div.appendChild(h2);
  }
  paragraphes.forEach((t) => {
    const p = document.createElement("p");
    p.textContent = t;
    div.appendChild(p);
  });
  return div;
}

function buildScrollFrames(media) {
  // Crée une image par pose : la variable --frame permet au CSS de synchroniser
  // leur apparition avec la progression de la timeline.
  const wrap = document.createElement("div");
  wrap.className = "imageCh0102";

  for (let i = 0; i < media.nombre_images; i++) {
    // L'animation source ne fournit pas la pose 41 : on ne génère pas cette image.
    if (i === 41) continue;
    const img = document.createElement("img");
    // Les index après la pose absente sont décalés pour conserver la suite CSS.
    const frame = i > 41 ? i - 1 : i;
    img.className = "johnny-frame" +
      (i === 0 ? " premiere" : "") +
      (i === media.nombre_images - 1 ? " derniere" : "");
    img.style.setProperty("--frame", String(frame));
    img.src =
      media.dossier +
      media.prefixe +
      String(i).padStart(2, "0") +
      (media.suffixe || "") +
      (media.extension || ".webp");
    img.alt = `${media.alt || "Johnny Silverhand apparaît dans la séquence"} — pose ${i + 1}`;
    img.loading = "lazy";
    wrap.appendChild(img);
  }
  return wrap;
}

export function createMedia(chapter) {
  // Les trois panneaux correspondent aux trois passages du récit.
  const wrap = document.createElement("div");
  wrap.className = "imagesCh imagesCh01";

  wrap.appendChild(
    blocTexte("chapter-content contentCh01 texte-a", `Chapitre 1 — ${chapter.titre}`, [
      chapter.texte[0],
    ]),
  );
  wrap.appendChild(blocTexte("chapter-content contentCh01 texte-b", null, [chapter.texte[1]]));
  wrap.appendChild(blocTexte("chapter-content contentCh01 texte-c", null, [chapter.texte[2]]));

  // Le décor et l'animation sont des médias distincts dans data.json.
  const fond = chapter.medias.find((m) => m.type === "image");
  if (fond) {
    const img = document.createElement("img");
    img.className = fond.classe;
    img.src = fond.src;
    img.alt = fond.alt;
    wrap.appendChild(img);
  }

  const scroll = chapter.medias.find((m) => m.type === "scroll_animation");
  // Les frames ne sont ajoutées que si une animation est décrite pour ce chapitre.
  if (scroll) wrap.appendChild(buildScrollFrames(scroll));

  return wrap;
}