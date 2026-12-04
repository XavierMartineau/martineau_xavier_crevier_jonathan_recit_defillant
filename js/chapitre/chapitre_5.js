// ============================================================================
// chapitre_5.js — La guerre : intro, images, Malorian au scroll, dialogues
// ============================================================================

const SUFFIXES = ["un", "deux", "trois", "quatre", "cinq", "six"];

function buildDialogue(d, classe) {
  // Dialogue réutilisable : ajoute un portrait et un nom seulement si les données les fournissent.
  const div = document.createElement("div");
  div.className = classe;
  if (d.portrait) {
    const img = document.createElement("img");
    img.className = "johnny-portrait";
    img.src = "assets/images/images_communes/Personnage_01.webp";
    img.alt = "Portrait de Johnny Silverhand";
    div.appendChild(img);
  }
  if (d.nom) {
    const span = document.createElement("span");
    span.className = "dialogue-nom";
    span.textContent = d.nom;
    div.appendChild(span);
  }
  const p = document.createElement("p");
  p.textContent = d.texte;
  div.appendChild(p);
  return div;
}

function buildScrollFrames(media) {
  const wrap = document.createElement("div");
  wrap.className = media.classe;
  wrap.setAttribute("role", "img");
  wrap.setAttribute("aria-label", media.alt || "");

  for (let i = 0; i < media.nombre_images; i++) {
    const pose = document.createElement("div");
    pose.className = "malorian-pose pose-" + SUFFIXES[i];
    wrap.appendChild(pose);
  }
  return wrap;
}

export function createMedia(chapter) {
  const wrap = document.createElement("div");
  wrap.className = "imagesCh imagesCh05";

  // Intro
  if (chapter.intro) {
    const intro = document.createElement("div");
    intro.className = "introCh05";
    const contenu = document.createElement("div");
    contenu.className = "introCh05-contenu";
    const h2 = document.createElement("h2");
    h2.className = "chapter-title Title05";
    h2.textContent = `Chapitre 5 — ${chapter.titre}`;
    contenu.appendChild(h2);
    chapter.intro.dialogues.forEach((d, i) =>
      contenu.appendChild(
        buildDialogue(d, `intro-dialogue intro-texte-${SUFFIXES[i] ?? String(i + 1)}`),
      ),
    );
    intro.appendChild(contenu);
    wrap.appendChild(intro);
  }

  // Médias : images fixes + animation du Malorian
  (chapter.medias || []).forEach((m) => {
    if (m.type === "image") {
      const img = document.createElement("img");
      img.className = m.classe;
      img.src = m.src;
      img.alt = m.alt;
      wrap.appendChild(img);
    } else if (m.type === "scroll_animation") {
      wrap.appendChild(buildScrollFrames(m));
    }
  });

  // Blocs de dialogues texte-a → texte-d
  (chapter.textes || []).forEach((bloc) => {
    const div = document.createElement("div");
    div.className = `chapter-content contentCh05 ${bloc.classe}`;
    bloc.dialogues.forEach((d) => div.appendChild(buildDialogue(d, "dialogue-ch05")));
    wrap.appendChild(div);
  });

  return wrap;
}