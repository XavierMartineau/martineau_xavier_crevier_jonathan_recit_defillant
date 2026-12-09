// ============================================================================
// chapitre_5.js — La guerre : intro, images, Malorian au scroll, dialogues
// ============================================================================

import { initScrollSprites } from "../scroll-sprites.js";

// Déclare SUFFIXES pour conserver la valeur utilisée dans la suite de cette action.
const SUFFIXES = ["un", "deux", "trois", "quatre", "cinq", "six"];

// Définit la fonction buildDialogue pour isoler cette étape du récit.
function buildDialogue(d, classe) {
  // Fabrique une bulle réutilisable pour l'introduction et les quatre scènes.
  // Le portrait et le nom sont facultatifs selon les champs présents dans data.json.
  // Déclare div pour conserver la valeur utilisée dans la suite de cette action.
  const div = document.createElement("div");
  // Associe les classes CSS qui définissent l’apparence de cet élément.
  div.className = classe;
  // Vérifie cette condition avant de déclencher le traitement correspondant.
  if (d.portrait) {
    // Déclare img pour conserver la valeur utilisée dans la suite de cette action.
    const img = document.createElement("img");
    // Associe les classes CSS qui définissent l’apparence de cet élément.
    img.className = "johnny-portrait";
    // Indique le fichier média à charger pour cet élément.
    img.src = "assets/images/images_communes/Personnage_01.webp";
    // Fournit une description de l’image aux technologies d’assistance.
    img.alt = "Portrait de Johnny Silverhand";
    // Ajoute le contenu construit au bon endroit dans le document.
    div.appendChild(img);
  }
  // Vérifie cette condition avant de déclencher le traitement correspondant.
  if (d.nom) {
    // Déclare span pour conserver la valeur utilisée dans la suite de cette action.
    const span = document.createElement("span");
    // Associe les classes CSS qui définissent l’apparence de cet élément.
    span.className = "dialogue-nom";
    // Insère le texte sans l’interpréter comme du HTML.
    span.textContent = d.nom;
    // Ajoute le contenu construit au bon endroit dans le document.
    div.appendChild(span);
  }
  // Déclare p pour conserver la valeur utilisée dans la suite de cette action.
  const p = document.createElement("p");
  // Insère le texte sans l’interpréter comme du HTML.
  p.textContent = d.texte;
  // Ajoute le contenu construit au bon endroit dans le document.
  div.appendChild(p);
  // Renvoie ce résultat à la fonction ou à l’appelant.
  return div;
}

// Définit la fonction buildScrollFrames pour isoler cette étape du récit.
function buildScrollFrames(media) {
  // Les poses du Malorian partagent une même zone ; le CSS choisit leur sprite visible.
  // Déclare wrap pour conserver la valeur utilisée dans la suite de cette action.
  const wrap = document.createElement("div");
  // Associe les classes CSS qui définissent l’apparence de cet élément.
  wrap.className = media.classe;
  // Met à jour cet attribut pour refléter l’état du contrôle.
  wrap.setAttribute("role", "img");
  // Met à jour cet attribut pour refléter l’état du contrôle.
  wrap.setAttribute("aria-label", media.alt || "");

  wrap.innerHTML = `<div class="malorian-pose"></div><canvas width="480" height="306" aria-hidden="true"></canvas>`;
  initScrollSprites(wrap, {
    timeline: "--chapitre-cinq",
    rangeSupport: "contain calc(5.75% + 0%) contain calc(5.75% + 2.15625%)",
    label: "l'animation du Malorian",
    framesPerSheet: 46,
    columns: 10,
    stages: [
      { start: 0, rotationStart: 0.095575, rotationEnd: 0.12115 },
      { start: 0.3025, rotationStart: 0.3025, rotationEnd: 0.328075 },
      { start: 0.535, rotationStart: 0.535, rotationEnd: 0.560575 },
      { start: 0.7675, rotationStart: 0.7675, rotationEnd: 0.793075 },
    ],
    sheetPath: (index) => `assets/images/scene_05/malorian-rotation-0${index + 1}.webp`,
  });
  // Renvoie ce résultat à la fonction ou à l’appelant.
  return wrap;
}

// Définit la fonction createMedia pour isoler cette étape du récit.
export function createMedia(chapter) {
  // L'ordre d'ajout est important : il définit l'ordre de lecture sans animations CSS.
  // Déclare wrap pour conserver la valeur utilisée dans la suite de cette action.
  const wrap = document.createElement("div");
  // Associe les classes CSS qui définissent l’apparence de cet élément.
  wrap.className = "imagesCh imagesCh05";

  // L'introduction est facultative ; elle présente le chapitre avant les scènes.
  // Vérifie cette condition avant de déclencher le traitement correspondant.
  if (chapter.intro) {
    // Déclare intro pour conserver la valeur utilisée dans la suite de cette action.
    const intro = document.createElement("div");
    // Associe les classes CSS qui définissent l’apparence de cet élément.
    intro.className = "introCh05";
    // Déclare contenu pour conserver la valeur utilisée dans la suite de cette action.
    const contenu = document.createElement("div");
    // Associe les classes CSS qui définissent l’apparence de cet élément.
    contenu.className = "introCh05-contenu";
    // Déclare h2 pour conserver la valeur utilisée dans la suite de cette action.
    const h2 = document.createElement("h2");
    // Associe les classes CSS qui définissent l’apparence de cet élément.
    h2.className = "chapter-title Title05";
    // Insère le texte sans l’interpréter comme du HTML.
    h2.textContent = `Chapitre 5 — ${chapter.titre}`;
    // Ajoute le contenu construit au bon endroit dans le document.
    contenu.appendChild(h2);
    // Répète l’action pour chaque élément concerné.
    chapter.intro.dialogues.forEach((d, i) =>
      // Ajoute le contenu construit au bon endroit dans le document.
      contenu.appendChild(
        // Exécute cette fonction pour effectuer l’action prévue.
        buildDialogue(d, `intro-dialogue intro-texte-${SUFFIXES[i] ?? String(i + 1)}`),
      ),
    );
    // Ajoute le contenu construit au bon endroit dans le document.
    intro.appendChild(contenu);
    // Ajoute le contenu construit au bon endroit dans le document.
    wrap.appendChild(intro);
  }

  // Les images fixes et l'animation sont sélectionnées selon leur type de média.
  (chapter.medias || []).forEach((m) => {
    // Vérifie cette condition avant de déclencher le traitement correspondant.
    if (m.type === "image") {
      // Déclare img pour conserver la valeur utilisée dans la suite de cette action.
      const img = document.createElement("img");
      // Associe les classes CSS qui définissent l’apparence de cet élément.
      img.className = m.classe;
      // Indique le fichier média à charger pour cet élément.
      img.src = m.src;
      // Fournit une description de l’image aux technologies d’assistance.
      img.alt = m.alt;
      // Ajoute le contenu construit au bon endroit dans le document.
      wrap.appendChild(img);
    } else if (m.type === "scroll_animation") {
      // Ajoute le contenu construit au bon endroit dans le document.
      wrap.appendChild(buildScrollFrames(m));
    }
  });

  // Les blocs narratifs suivent les images ; chaque classe identifie un palier du récit.
  (chapter.textes || []).forEach((bloc) => {
    // Déclare div pour conserver la valeur utilisée dans la suite de cette action.
    const div = document.createElement("div");
    // Associe les classes CSS qui définissent l’apparence de cet élément.
    div.className = `chapter-content contentCh05 ${bloc.classe}`;
    // Répète l’action pour chaque élément concerné.
    bloc.dialogues.forEach((d) => div.appendChild(buildDialogue(d, "dialogue-ch05")));
    // Ajoute le contenu construit au bon endroit dans le document.
    wrap.appendChild(div);
  });

  // Renvoie ce résultat à la fonction ou à l’appelant.
  return wrap;
}
