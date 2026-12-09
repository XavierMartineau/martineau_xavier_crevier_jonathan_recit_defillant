// ============================================================================
// chapitre_6.js — Voilà mon histoire : épilogue (répliques qui s'accumulent)
// ============================================================================

const N = 6;

export function createMedia(chapter) {
  // L'épilogue est une scène unique ; ses répliques s'accumulent à mesure du scroll.
  const plan = chapter.contenu.plans[0];

  const bloc = document.createElement("div");
  bloc.className = `souvenirCh0${N}`;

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
  // Les dialogues restent groupés pour être révélés par la timeline du chapitre.
  paroles.className = `parolesCh0${N}`;

  if (plan.titre) {
    const h2 = document.createElement("h2");
    h2.className = `chapter-title Title0${N}`;
    h2.textContent = `Chapitre ${N} — ${chapter.titre}`;
    paroles.appendChild(h2);
  }

  // Une bulle distincte par réplique permet de les afficher progressivement.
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
  const wrap = document.createElement("div");
  wrap.className = `imagesCh imagesCh0${N}`;
  wrap.appendChild(bloc);
  return wrap;
}

export function animate(section) {
  // Le déplacement du décor est un enrichissement facultatif de l'épilogue.
  if (!(window.gsap && window.ScrollTrigger)) return;
  const fond = section.querySelector(`.fondCh0${N}`);
  if (fond) {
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
  }
}