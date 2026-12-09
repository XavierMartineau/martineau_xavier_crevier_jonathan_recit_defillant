// ============================================================================
// chapitre_3.js — Verre qui tourne + souvenirs à deux portraits (Johnny & Alt)
// ============================================================================

import { initScrollSprites } from "../scroll-sprites.js";

// Déclare N pour conserver la valeur utilisée dans la suite de cette action.
const N = 3;
// Déclare SUFFIXES pour conserver la valeur utilisée dans la suite de cette action.
const SUFFIXES = ["un", "deux", "trois", "quatre", "cinq", "six"];

// Définit la fonction buildSouvenir pour isoler cette étape du récit.
function buildSouvenir(chapter, plan, suffixe) {
  // Transforme un souvenir en décor, portraits (un ou plusieurs) et répliques.
  // Les portraits sont fournis comme tableau, car Johnny et Alt peuvent coexister.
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

  // Chaque portrait garde sa classe de placement et son texte alternatif propres.
  (plan.portraits || []).forEach((pt) => {
    // Déclare img pour conserver la valeur utilisée dans la suite de cette action.
    const img = document.createElement("img");
    // Associe les classes CSS qui définissent l’apparence de cet élément.
    img.className = `personnageCh0${N} ${pt.classe}`;
    // Indique le fichier média à charger pour cet élément.
    img.src = pt.src;
    // Fournit une description de l’image aux technologies d’assistance.
    img.alt = pt.alt || "";
    // Ajoute le contenu construit au bon endroit dans le document.
    bloc.appendChild(img);
  });

  // Déclare paroles pour conserver la valeur utilisée dans la suite de cette action.
  const paroles = document.createElement("div");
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

  // Le nom est séparé du texte pour être mis en valeur par le CSS.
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

// Définit la fonction buildVerre pour isoler cette étape du récit.
function buildVerre() {
  // Déclare verre pour conserver la valeur utilisée dans la suite de cette action.
  const verre = document.createElement("div");
  // Associe les classes CSS qui définissent l’apparence de cet élément.
  verre.className = "verreCh03";
  // Met à jour cet attribut pour refléter l’état du contrôle.
  verre.setAttribute(
    "role",
    "img",
  );
  // Met à jour cet attribut pour refléter l’état du contrôle.
  verre.setAttribute(
    "aria-label",
    "Un verre de whisky et les lunettes de Johnny tournent",
  );
  // Met à jour cette valeur pour l’utiliser dans la prochaine étape.
  verre.innerHTML = `<div class="verre-pose"></div><canvas width="640" height="480" aria-hidden="true"></canvas>`;
  initScrollSprites(verre, {
    timeline: "--chapitre-trois",
    rangeSupport: "contain calc(2% + 0%) contain calc(2% + 1.5%)",
    label: "l'animation du verre",
    framesPerSheet: 31,
    columns: 8,
    stages: [
      { start: 0, rotationStart: 0.166667, rotationEnd: 0.198667 },
      { start: 0.333333, rotationStart: 0.333333, rotationEnd: 0.365333 },
      { start: 0.5, rotationStart: 0.5, rotationEnd: 0.532 },
      { start: 0.666667, rotationStart: 0.666667, rotationEnd: 0.698667 },
      { start: 0.833333, rotationStart: 0.833333, rotationEnd: 0.865333 },
    ],
    sheetPath: (index) => `assets/images/scene_03/verre-rotation-0${index + 1}.webp`,
  });
  // Renvoie ce résultat à la fonction ou à l’appelant.
  return verre;
}

// Définit la fonction createMedia pour isoler cette étape du récit.
export function createMedia(chapter) {
  // Le verre ouvre le chapitre ; les médias de type souvenir suivent dans l'ordre JSON.
  // Déclare wrap pour conserver la valeur utilisée dans la suite de cette action.
  const wrap = document.createElement("div");
  // Associe les classes CSS qui définissent l’apparence de cet élément.
  wrap.className = `imagesCh imagesCh0${N}`;
  // Ajoute le contenu construit au bon endroit dans le document.
  wrap.appendChild(buildVerre());
  // Répète l’action pour chaque élément concerné.
  chapter.medias.filter((media) => media.type === "souvenir").forEach((plan, i) =>
    // Ajoute le contenu construit au bon endroit dans le document.
    wrap.appendChild(buildSouvenir(chapter, plan, SUFFIXES[i] ?? String(i + 1))),
  );
  // Renvoie ce résultat à la fonction ou à l’appelant.
  return wrap;
}

// Définit la fonction animate pour isoler cette étape du récit.
export function animate(section) {
  // Décale légèrement chaque décor en fonction du scroll pour créer de la profondeur.
  // Vérifie cette condition avant de déclencher le traitement correspondant.
  if (!(window.gsap && window.ScrollTrigger)) return;
  // Répète l’action pour chaque élément concerné.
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
