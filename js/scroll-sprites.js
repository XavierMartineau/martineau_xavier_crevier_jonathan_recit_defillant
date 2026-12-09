// Dessine une seule pose à la fois et ne charge que la planche nécessaire.
export function initScrollSprites(container, options) {
  const timelineSupported =
    CSS.supports("view-timeline-name", options.timeline) &&
    CSS.supports("animation-timeline", options.timeline) &&
    CSS.supports("animation-range", options.rangeSupport);
  if (!timelineSupported) return;

  const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");
  const canvas = container.querySelector("canvas");
  const context = canvas.getContext("2d");
  if (!context) {
    console.error(`Impossible d'afficher ${options.label} : canvas indisponible.`);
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
      const frame = wantedFrame % options.framesPerSheet;
      context.clearRect(0, 0, canvas.width, canvas.height);
      context.drawImage(
        sheet,
        (frame % options.columns) * canvas.width,
        Math.floor(frame / options.columns) * canvas.height,
        canvas.width,
        canvas.height,
        0,
        0,
        canvas.width,
        canvas.height,
      );
      renderedFrame = wantedFrame;
    }
    container.classList.add("canvas-active");
  }

  function update() {
    scheduled = false;
    if (!motion.matches) {
      container.classList.remove("canvas-active");
      return;
    }

    const section = container.closest("section");
    if (!section) return;
    const rect = section.getBoundingClientRect();
    if (rect.bottom <= 0 || rect.top >= window.innerHeight) return;

    const progress = Math.max(0, Math.min(1, -rect.top / (rect.height - window.innerHeight)));
    let index = 0;
    while (index < options.stages.length - 1 && progress >= options.stages[index + 1].start) index++;
    if (failedIndex !== index) failedIndex = -1;
    const stage = options.stages[index];
    const rotation = Math.max(0, Math.min(1, (progress - stage.rotationStart) / (stage.rotationEnd - stage.rotationStart)));
    wantedFrame = index * options.framesPerSheet + Math.floor(rotation * (options.framesPerSheet - 1));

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
      console.error(`Impossible de charger la planche ${index + 1} de ${options.label}.`);
    };
    image.src = options.sheetPath(index);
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
