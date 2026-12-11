// ============================================================================
// chapitre_2.js — Le band : souvenirs (fond + portrait + répliques)
// ============================================================================

// Déclare N pour conserver la valeur utilisée dans la suite de cette action.
const N = 2;

// Définit la fonction buildSouvenir pour isoler cette étape du récit.
function buildSouvenir(chapter, plan, suffixe, index) {
  // Un plan de data.json devient une scène autonome : décor, personnage, puis texte.
  // Le suffixe permet au CSS de sélectionner chaque souvenir pendant le défilement.
  // Déclare bloc pour conserver la valeur utilisée dans la suite de cette action.
  const bloc = document.createElement("div");
  // Associe les classes CSS qui définissent l’apparence de cet élément.
  bloc.className = `souvenirCh0${N} souvenir-${suffixe}`;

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
  // Le panneau de paroles reste au-dessus du décor et du portrait dans l'empilement CSS.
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

  // Une scène peut contenir plusieurs répliques ; le tableau vide est accepté.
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
  // Renvoie ce résultat à la fonction ou à l’appelant.
  return bloc;
}

// Déclare SUFFIXES pour conserver la valeur utilisée dans la suite de cette action.
const SUFFIXES = ["un", "deux", "trois", "quatre", "cinq", "six"];

// Définit la fonction createMedia pour isoler cette étape du récit.
export function createMedia(chapter) {
  // Le wrapper commun permet aux règles Cha02 de contrôler les trois scènes ensemble.
  // Déclare wrap pour conserver la valeur utilisée dans la suite de cette action.
  const wrap = document.createElement("div");
  // Associe les classes CSS qui définissent l’apparence de cet élément.
  wrap.className = `imagesCh imagesCh0${N}`;
  // Répète l’action pour chaque élément concerné.
  chapter.contenu.plans.forEach((plan, i) =>
    // Ajoute le contenu construit au bon endroit dans le document.
    wrap.appendChild(buildSouvenir(chapter, plan, SUFFIXES[i] ?? String(i + 1), i)),
  );
  // Renvoie ce résultat à la fonction ou à l’appelant.
  return wrap;
}

/* ================================================================================================================== */

                                                    /* GSAP (ypercent) */

/* ================================================================================================================== */

// Définit la fonction animate pour isoler cette étape du récit.
export function animate(section) {
  // Le mouvement de parallaxe est décoratif : sans GSAP, les scènes restent lisibles.
  // Vérifie cette condition avant de déclencher le traitement correspondant.
  if (!(window.gsap && window.ScrollTrigger)) return;
  
  section.querySelectorAll(`.fondCh0${N}`).forEach((fond) => {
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
  });
}
