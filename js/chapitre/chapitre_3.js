// ============================================================================
// chapitre_3.js — Verre qui tourne + souvenirs à deux portraits (Johnny & Alt)
// ============================================================================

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
  initVerre(verre);
  // Renvoie ce résultat à la fonction ou à l’appelant.
  return verre;
}

function initVerre(verre) {
  const timelineSupported =
    CSS.supports("view-timeline-name", "--chapitre-trois") &&
    CSS.supports("animation-timeline", "--chapitre-trois") &&
    CSS.supports("animation-range", "contain calc(2% + 0%) contain calc(2% + 1.5%)");
  if (!timelineSupported) return;

  const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
  const canvas = verre.querySelector("canvas");
  const context = canvas.getContext("2d");
  if (!context) {
    console.error("Impossible d'afficher l'animation du verre : canvas indisponible.");
    return;
  }

  let sheet = null;
  let sheetIndex = -1;
  let pendingIndex = -1;
  let failedIndex = -1;
  let requestId = 0;
  let wantedFrame = 0;
  let renderedFrame = -1;
  let scheduled = false;

  function draw() {
    if (renderedFrame !== wantedFrame) {
      const frame = wantedFrame % 31;
      context.clearRect(0, 0, canvas.width, canvas.height);
      context.drawImage(sheet, (frame % 8) * 640, Math.floor(frame / 8) * 480, 640, 480, 0, 0, 640, 480);
      renderedFrame = wantedFrame;
    }
    verre.classList.add("canvas-active");
  }

  function update() {
    scheduled = false;
    if (!motion.matches) {
      verre.classList.remove("canvas-active");
      return;
    }

    const section = verre.closest("section");
    if (!section) return;
    const rect = section.getBoundingClientRect();
    if (rect.bottom <= 0 || rect.top >= window.innerHeight) return;

    const progress = Math.max(0, Math.min(1, -rect.top / (rect.height - window.innerHeight)));
    const starts = [0.166667, 0.333333, 0.5, 0.666667, 0.833333];
    let index = 0;
    while (index < starts.length - 1 && progress >= starts[index + 1]) index++;
    if (failedIndex !== index) failedIndex = -1;
    const rotation = Math.max(0, Math.min(1, (progress - starts[index]) / 0.032));
    wantedFrame = index * 31 + Math.floor(rotation * 30);

    if (sheetIndex === index) {
      if (pendingIndex !== -1) {
        requestId++;
        pendingIndex = -1;
      }
      draw();
      return;
    }
    if (pendingIndex === index || failedIndex === index) return;

    pendingIndex = index;
    failedIndex = -1;
    const id = ++requestId;
    const image = new Image();
    image.onload = () => {
      if (id !== requestId) return;
      pendingIndex = -1;
      sheet = image;
      sheetIndex = index;
      if (motion.matches) draw();
    };
    image.onerror = () => {
      if (id !== requestId) return;
      pendingIndex = -1;
      failedIndex = index;
      console.error(`Impossible de charger la planche ${index + 1} de l'animation du verre.`);
    };
    image.src = `assets/images/scene_03/verre-rotation-0${index + 1}.webp`;
  }

  function schedule() {
    if (scheduled) return;
    scheduled = true;
    window.requestAnimationFrame(update);
  }

  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);
  motion.addEventListener("change", schedule);
  schedule();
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
