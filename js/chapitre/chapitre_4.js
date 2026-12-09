// ============================================================================
// chapitre_4.js — Avant la tour : souvenirs (fond + portrait + répliques)
// ============================================================================

const N = 4;
const SUFFIXES = ["un", "deux", "trois", "quatre", "cinq", "six"];

function buildSouvenir(chapter, plan, suffixe) {
  // Un objet "plan" de data.json produit une scène indépendante avec son décor,
  // son personnage et les paroles qui lui sont associées.
  const bloc = document.createElement("div");
  bloc.className = `souvenirCh0${N} souvenir-${suffixe}`;

  const fond = document.createElement("img");
  fond.className = `fondCh0${N}`;
  fond.src = plan.fond.src;
  fond.alt = plan.fond.alt || "";
  bloc.appendChild(fond);

  const img = document.createElement("img");
  img.className = `personnageCh0${N} ${plan.portrait.classe}`;
  img.src = plan.portrait.src;
  img.alt = plan.portrait.alt || "";
  bloc.appendChild(img);

  const paroles = document.createElement("div");
  // Garder les paroles dans leur propre conteneur simplifie leur placement responsive.
  paroles.className = `parolesCh0${N}`;

  if (plan.titre) {
    const h2 = document.createElement("h2");
    h2.className = `chapter-title Title0${N}`;
    h2.textContent = `Chapitre ${N} — ${chapter.titre}`;
    paroles.appendChild(h2);
  }

  // Les classes d'auteur distinguent les styles de Johnny et d'Alt.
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

export function createMedia(chapter) {
  // Les suffixes permettent d'afficher les souvenirs dans leur ordre narratif.
  const wrap = document.createElement("div");
  wrap.className = `imagesCh imagesCh0${N}`;
  chapter.contenu.plans.forEach((plan, i) =>
    wrap.appendChild(buildSouvenir(chapter, plan, SUFFIXES[i] ?? String(i + 1))),
  );
  return wrap;
}

export function animate(section) {
  // Le léger déplacement du décor accompagne le scroll sans affecter le contenu.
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