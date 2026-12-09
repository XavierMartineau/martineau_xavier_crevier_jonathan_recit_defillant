// ============================================================================
// chapitre_3.js — Verre qui tourne + souvenirs à deux portraits (Johnny & Alt)
// ============================================================================

const N = 3;
const SUFFIXES = ["un", "deux", "trois", "quatre", "cinq", "six"];

function buildSouvenir(chapter, plan, suffixe) {
  // Transforme un souvenir en décor, portraits (un ou plusieurs) et répliques.
  // Les portraits sont fournis comme tableau, car Johnny et Alt peuvent coexister.
  const bloc = document.createElement("div");
  bloc.className = `souvenirCh0${N} souvenir-${suffixe}`;

  const fond = document.createElement("img");
  fond.className = `fondCh0${N}`;
  fond.src = plan.fond.src;
  fond.alt = plan.fond.alt || "";
  bloc.appendChild(fond);

  // Chaque portrait garde sa classe de placement et son texte alternatif propres.
  (plan.portraits || []).forEach((pt) => {
    const img = document.createElement("img");
    img.className = `personnageCh0${N} ${pt.classe}`;
    img.src = pt.src;
    img.alt = pt.alt || "";
    bloc.appendChild(img);
  });

  const paroles = document.createElement("div");
  paroles.className = `parolesCh0${N}`;

  if (plan.titre) {
    const h2 = document.createElement("h2");
    h2.className = `chapter-title Title0${N}`;
    h2.textContent = `Chapitre ${N} — ${chapter.titre}`;
    paroles.appendChild(h2);
  }

  // Le nom est séparé du texte pour être mis en valeur par le CSS.
  (plan.repliques || []).forEach((r) => {
    const p = document.createElement("p");
    p.className = `repliqueCh0${N} ${r.auteur}`;
    const span = document.createElement("span");
    span.textContent = r.nom;
    p.appendChild(span);
    p.appendChild(document.createTextNode(" " + r.texte));
    paroles.appendChild(p);
  });

  bloc.appendChild(paroles);
  return bloc;
}

function buildVerre() {
  // Chaque élément affiche une planche de sprites différente selon la timeline CSS.
  const verre = document.createElement("div");
  verre.className = "verreCh03";
  verre.setAttribute(
    "role",
    "img",
  );
  verre.setAttribute(
    "aria-label",
    "Un verre de whisky et les lunettes de Johnny tournent",
  );
  verre.innerHTML = `
    <div class="verre-pose verre-un"></div>
    <div class="verre-pose verre-deux"></div>
    <div class="verre-pose verre-trois"></div>
    <div class="verre-pose verre-quatre"></div>
    <div class="verre-pose verre-cinq"></div>`;
  return verre;
}

export function createMedia(chapter) {
  // Le verre ouvre le chapitre ; les médias de type souvenir suivent dans l'ordre JSON.
  const wrap = document.createElement("div");
  wrap.className = `imagesCh imagesCh0${N}`;
  wrap.appendChild(buildVerre());
  chapter.medias.filter((media) => media.type === "souvenir").forEach((plan, i) =>
    wrap.appendChild(buildSouvenir(chapter, plan, SUFFIXES[i] ?? String(i + 1))),
  );
  return wrap;
}

export function animate(section) {
  // Décale légèrement chaque décor en fonction du scroll pour créer de la profondeur.
  if (!(window.gsap && window.ScrollTrigger)) return;
  section.querySelectorAll(`.fondCh0${N}`).forEach((fond) => {
    window.gsap.fromTo(
      fond,
      { yPercent: -6 },
      {
        yPercent: 6,
        ease: "none",
        scrollTrigger: {
          trigger: fond.closest(`.souvenirCh0${N}`) || fond,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      },
    );
  });
}