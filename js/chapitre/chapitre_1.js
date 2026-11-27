// ============================================================================
// chapitre_1.js — Fond + animation de Johnny (46 frames) pilotée au scroll
// ============================================================================

function blocTexte(classe, titre, paragraphes) {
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
  const wrap = document.createElement("div");
  wrap.className = "scroll-anim imageCh0102";
  wrap.setAttribute("role", "img");
  wrap.setAttribute("aria-label", media.alt || "");

  for (let i = 0; i < media.nombre_images; i++) {
    const img = document.createElement("img");
    img.className = "scroll-frame johnny-frame" + (i === 0 ? " premiere" : "");
    img.style.setProperty("--frame", String(i));
    img.src =
      media.dossier +
      media.prefixe +
      String(i) +
      (media.suffixe || "") +
      (media.extension || ".png");
    img.alt = "";
    img.loading = "lazy";
    wrap.appendChild(img);
  }
  return wrap;
}

function animateScrollFrames(container) {
  if (!(window.gsap && window.ScrollTrigger)) return;
  const frames = container.querySelectorAll(".scroll-frame");
  if (!frames.length) return;

  window.ScrollTrigger.create({
    trigger: container,
    start: "top top",
    end: "+=" + frames.length * 25 + "%",
    pin: true,
    scrub: true,
    onUpdate(self) {
      const i = Math.min(
        frames.length - 1,
        Math.round(self.progress * (frames.length - 1)),
      );
      frames.forEach((f, idx) => f.classList.toggle("active", idx === i));
    },
  });
}

export function createMedia(chapter) {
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

export function animate(section) {
  const cont = section.querySelector(".scroll-anim");
  if (cont) animateScrollFrames(cont);
}