// ============================================================================
// chapitre_1.js — Fond + animation de Johnny pilotée au scroll
// ============================================================================

function blocTexte(classe, titre, paragraphes) {
  // Fabrique un bloc accessible avec un titre optionnel.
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
  // Construit une succession de poses ; chaque pose reçoit son propre décalage CSS.
  const wrap = document.createElement("div");
  wrap.className = "imageCh0102";

  for (let i = 0; i < media.nombre_images; i++) {
    if (i === 41) continue;
    const img = document.createElement("img");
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
  // La scène combine trois blocs de texte, un décor et une séquence d'images.
  const wrap = document.createElement("div");
  wrap.className = "imagesCh imagesCh01";

  wrap.appendChild(
    blocTexte("chapter-content contentCh01 texte-a", `Chapitre 1 — ${chapter.titre}`, [
      chapter.texte[0],
    ]),
  );
  wrap.appendChild(blocTexte("chapter-content contentCh01 texte-b", null, [chapter.texte[1]]));
  wrap.appendChild(blocTexte("chapter-content contentCh01 texte-c", null, [chapter.texte[2]]));

  const fond = chapter.medias.find((m) => m.type === "image");
  if (fond) {
    const img = document.createElement("img");
    img.className = fond.classe;
    img.src = fond.src;
    img.alt = fond.alt;
    wrap.appendChild(img);
  }

  const scroll = chapter.medias.find((m) => m.type === "scroll_animation");
  if (scroll) wrap.appendChild(buildScrollFrames(scroll));

  return wrap;
}