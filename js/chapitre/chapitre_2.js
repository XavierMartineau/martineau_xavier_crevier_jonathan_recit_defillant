// ============================================================================
// chapitre_2.js — Le band : souvenirs (fond + portrait + répliques)
// ============================================================================

const N = 2;

function buildSouvenir(chapter, plan, suffixe, index) {
  // Un plan de data.json devient une scène autonome : décor, personnage, puis texte.
  // Le suffixe permet au CSS de sélectionner chaque souvenir pendant le défilement.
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
  // Le panneau de paroles reste au-dessus du décor et du portrait dans l'empilement CSS.
  paroles.className = `parolesCh0${N}`;

  if (plan.titre) {
    const h2 = document.createElement("h2");
    h2.className = `chapter-title Title0${N}`;
    h2.textContent = `Chapitre ${N} — ${chapter.titre}`;
    paroles.appendChild(h2);
  }

  // Une scène peut contenir plusieurs répliques ; le tableau vide est accepté.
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

const SUFFIXES = ["un", "deux", "trois", "quatre", "cinq", "six"];

export function createMedia(chapter) {
  // Le wrapper commun permet aux règles Cha02 de contrôler les trois scènes ensemble.
  const wrap = document.createElement("div");
  wrap.className = `imagesCh imagesCh0${N}`;
  chapter.contenu.plans.forEach((plan, i) =>
    wrap.appendChild(buildSouvenir(chapter, plan, SUFFIXES[i] ?? String(i + 1), i)),
  );
  return wrap;
}

export function animate(section) {
  // Le mouvement de parallaxe est décoratif : sans GSAP, les scènes restent lisibles.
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