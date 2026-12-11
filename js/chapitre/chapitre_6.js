// ============================================================================
// chapitre_6.js — Voilà mon histoire : épilogue (répliques qui s'accumulent)
// ============================================================================

// Déclare N pour conserver la valeur utilisée dans la suite de cette action.
const N = 6;

// Définit la fonction createMedia pour isoler cette étape du récit.
export function createMedia(chapter) {
  // L'épilogue est une scène unique ; ses répliques s'accumulent à mesure du scroll.
  // Déclare plan pour conserver la valeur utilisée dans la suite de cette action.
  const plan = chapter.contenu.plans[0];

  // Déclare bloc pour conserver la valeur utilisée dans la suite de cette action.
  const bloc = document.createElement("div");
  // Associe les classes CSS qui définissent l’apparence de cet élément.
  bloc.className = `souvenirCh0${N}`;

  // Déclare fond pour conserver la valeur utilisée dans la suite de cette action.
  const fond = document.createElement("img");
  // Associe les classes CSS qui définissent l’apparence de cet élément.
  fond.className = `fondCh0${N}`;
  // Indique le fichier média à charger pour cet élément.
  fond.src = plan.fond.src;
  // Fournit une description de l’image aux technologies d’assistance.
  fond.alt = plan.fond.alt || "";
  // Ajoute le contenu construit au bon endroit dans le document.
  bloc.appendChild(fond);

  // Déclare img pour conserver la valeur utilisée dans la suite de cette action.
  const img = document.createElement("img");
  // Associe les classes CSS qui définissent l’apparence de cet élément.
  img.className = `personnageCh0${N} ${plan.portrait.classe}`;
  // Indique le fichier média à charger pour cet élément.
  img.src = plan.portrait.src;
  // Fournit une description de l’image aux technologies d’assistance.
  img.alt = plan.portrait.alt || "";
  // Ajoute le contenu construit au bon endroit dans le document.
  bloc.appendChild(img);

  // Déclare paroles pour conserver la valeur utilisée dans la suite de cette action.
  const paroles = document.createElement("div");
  // Les dialogues restent groupés pour être révélés par la timeline du chapitre.
  // Associe les classes CSS qui définissent l’apparence de cet élément.
  paroles.className = `parolesCh0${N}`;

  // Vérifie cette condition avant de déclencher le traitement correspondant.
  if (plan.titre) {
    // Déclare h2 pour conserver la valeur utilisée dans la suite de cette action.
    const h2 = document.createElement("h2");
    // Associe les classes CSS qui définissent l’apparence de cet élément.
    h2.className = `chapter-title Title0${N}`;
    // Insère le texte sans l’interpréter comme du HTML.
    h2.textContent = `Chapitre ${N} — ${chapter.titre}`;
    // Ajoute le contenu construit au bon endroit dans le document.
    paroles.appendChild(h2);
  }

  // Une bulle distincte par réplique permet de les afficher progressivement.
  (plan.repliques || []).forEach((r) => {
    // Déclare p pour conserver la valeur utilisée dans la suite de cette action.
    const p = document.createElement("p");
    // Associe les classes CSS qui définissent l’apparence de cet élément.
    p.className = `repliqueCh0${N} ${r.auteur}`;
    // Déclare span pour conserver la valeur utilisée dans la suite de cette action.
    const span = document.createElement("span");
    // Insère le texte sans l’interpréter comme du HTML.
    span.textContent = r.nom;
    // Ajoute le contenu construit au bon endroit dans le document.
    p.appendChild(span);
    // Ajoute le contenu construit au bon endroit dans le document.
    p.appendChild(document.createTextNode(" " + r.texte));
    // Ajoute le contenu construit au bon endroit dans le document.
    paroles.appendChild(p);
  });

  // Ajoute le contenu construit au bon endroit dans le document.
  bloc.appendChild(paroles);
  // Déclare wrap pour conserver la valeur utilisée dans la suite de cette action.
  const wrap = document.createElement("div");
  // Associe les classes CSS qui définissent l’apparence de cet élément.
  wrap.className = `imagesCh imagesCh0${N}`;
  // Ajoute le contenu construit au bon endroit dans le document.
  wrap.appendChild(bloc);
  // Renvoie ce résultat à la fonction ou à l’appelant.
  return wrap;
}

/* ================================================================================================================== */

                                                    /* GSAP (ypercent) */

/* ================================================================================================================== */

// Définit la fonction animate pour isoler cette étape du récit.
export function animate(section) {
  // Le déplacement du décor est un enrichissement facultatif de l'épilogue.
  // Vérifie cette condition avant de déclencher le traitement correspondant.
  if (!(window.gsap && window.ScrollTrigger)) return;
  
  const fond = section.querySelector(`.fondCh0${N}`);
  
  if (fond) {
    // Configure les positions de départ et d’arrivée de cette animation.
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
