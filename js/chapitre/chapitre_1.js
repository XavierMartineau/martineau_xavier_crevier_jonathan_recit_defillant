// ============================================================================
// chapitre_1.js — Fond + animation de Johnny pilotée au scroll
// ============================================================================

// Définit la fonction blocTexte pour isoler cette étape du récit.
function blocTexte(classe, titre, paragraphes) {
  // Centralise la création des panneaux narratifs du chapitre.
  // textContent est utilisé pour traiter les données comme du texte, pas comme du HTML.
  // Déclare div pour conserver la valeur utilisée dans la suite de cette action.
  const div = document.createElement("div");
  // Associe les classes CSS qui définissent l’apparence de cet élément.
  div.className = classe;
  // Vérifie cette condition avant de déclencher le traitement correspondant.
  if (titre) {
    // Déclare h2 pour conserver la valeur utilisée dans la suite de cette action.
    const h2 = document.createElement("h2");
    // Associe les classes CSS qui définissent l’apparence de cet élément.
    h2.className = "chapter-title Title01";
    // Insère le texte sans l’interpréter comme du HTML.
    h2.textContent = titre;
    // Ajoute le contenu construit au bon endroit dans le document.
    div.appendChild(h2);
  }
  // Répète l’action pour chaque élément concerné.
  paragraphes.forEach((t) => {
    // Chaque texte est une réplique de Johnny : portrait, nom, puis parole.
    const p = document.createElement("p");
    p.className = "repliqueCh01 johnny";
    const tete = document.createElement("img");
    tete.className = "teteCh01";
    tete.src = "assets/images/images_communes/Personnage_01.webp";
    tete.alt = "";
    p.appendChild(tete);
    const span = document.createElement("span");
    span.textContent = "Johnny";
    p.appendChild(span);
    p.appendChild(document.createTextNode(" " + t));
    // Ajoute le contenu construit au bon endroit dans le document.
    div.appendChild(p);
  });
  // Renvoie ce résultat à la fonction ou à l’appelant.
  return div;
}

// Définit la fonction buildScrollFrames pour isoler cette étape du récit.
function buildScrollFrames(media) {
  // Crée une image par pose : la variable --frame permet au CSS de synchroniser
  // leur apparition avec la progression de la timeline.
  // Déclare wrap pour conserver la valeur utilisée dans la suite de cette action.
  const wrap = document.createElement("div");
  // Associe les classes CSS qui définissent l’apparence de cet élément.
  wrap.className = "imageCh0102";

  // Répète l’action pour chaque élément concerné.
  for (let i = 0; i < media.nombre_images; i++) {
    // L'animation source ne fournit pas la pose 41 : on ne génère pas cette image.
    // Vérifie cette condition avant de déclencher le traitement correspondant.
    if (i === 41) continue;
    // Déclare img pour conserver la valeur utilisée dans la suite de cette action.
    const img = document.createElement("img");
    // Les index après la pose absente sont décalés pour conserver la suite CSS.
    // Déclare frame pour conserver la valeur utilisée dans la suite de cette action.
    const frame = i > 41 ? i - 1 : i;
    // Associe les classes CSS qui définissent l’apparence de cet élément.
    img.className = "johnny-frame" +
      (i === 0 ? " premiere" : "") +
      (i === media.nombre_images - 1 ? " derniere" : "");
    // Met à jour cette propriété CSS pour synchroniser l’apparence.
    img.style.setProperty("--frame", String(frame));
    // Indique le fichier média à charger pour cet élément.
    img.src =
      // Effectue cette étape du traitement du récit.
      media.dossier +
      // Effectue cette étape du traitement du récit.
      media.prefixe +
      String(i).padStart(2, "0") +
      (media.suffixe || "") +
      (media.extension || ".webp");
    // Fournit une description de l’image aux technologies d’assistance.
    img.alt = `${media.alt || "Johnny Silverhand apparaît dans la séquence"} — pose ${i + 1}`;
    // Demande au navigateur de charger cette image au moment opportun.
    // Demande au navigateur de charger cette image de façon différée.
    img.loading = "lazy";
    // Ajoute le contenu construit au bon endroit dans le document.
    wrap.appendChild(img);
  }
  // Renvoie ce résultat à la fonction ou à l’appelant.
  return wrap;
}

// Définit la fonction createMedia pour isoler cette étape du récit.
export function createMedia(chapter) {
  // Le titre et les répliques partagent un panneau afin de pouvoir s'empiler.
  const wrap = document.createElement("div");
  // Associe les classes CSS qui définissent l’apparence de cet élément.
  wrap.className = "imagesCh imagesCh01";

  // Chaque réplique apparaît sur la timeline et reste visible ensuite.
  const total = chapter.texte.length;
  const portion = 90 / total;
  const contenu = blocTexte(
    "chapter-content contentCh01",
    `Chapitre 1 — ${chapter.titre}`,
    chapter.texte,
  );
  const repliques = document.createElement("div");
  repliques.className = "repliquesCh01";
  contenu.querySelectorAll(".repliqueCh01").forEach((replique, i) => {
    replique.classList.add(`texte-${i}`);
    replique.style.setProperty("--debut", `${(i * portion).toFixed(3)}%`);
    replique.style.setProperty("--fin", `${((i + 1) * portion).toFixed(3)}%`);
    repliques.appendChild(replique);
  });
  contenu.appendChild(repliques);
  wrap.appendChild(contenu);

  // Le décor et l'animation sont des médias distincts dans data.json.
  // Déclare fond pour conserver la valeur utilisée dans la suite de cette action.
  const fond = chapter.medias.find((m) => m.type === "image");
  // Vérifie cette condition avant de déclencher le traitement correspondant.
  if (fond) {
    // Déclare img pour conserver la valeur utilisée dans la suite de cette action.
    const img = document.createElement("img");
    // Associe les classes CSS qui définissent l’apparence de cet élément.
    img.className = fond.classe;
    // Indique le fichier média à charger pour cet élément.
    img.src = fond.src;
    // Fournit une description de l’image aux technologies d’assistance.
    img.alt = fond.alt;
    // Ajoute le contenu construit au bon endroit dans le document.
    wrap.appendChild(img);
  }

  // Déclare scroll pour conserver la valeur utilisée dans la suite de cette action.
  const scroll = chapter.medias.find((m) => m.type === "scroll_animation");
  // Les frames ne sont ajoutées que si une animation est décrite pour ce chapitre.
  // Vérifie cette condition avant de déclencher le traitement correspondant.
  if (scroll) wrap.appendChild(buildScrollFrames(scroll));

  // Renvoie ce résultat à la fonction ou à l’appelant.
  return wrap;
}
