const chapter = document.getElementById("Chap01");
const scene = chapter?.querySelector(".imagesCh01");
const canvas = chapter?.querySelector("#canvas-johnny");
const texts = chapter?.querySelectorAll(".contentCh01");

if (!chapter || !scene || !(canvas instanceof HTMLCanvasElement) || !texts) {
  throw new Error("Les éléments du chapitre 1 sont introuvables.");
}

const context = canvas.getContext("2d");
if (!context) {
  throw new Error("Le canvas de Johnny ne peut pas être initialisé.");
}

const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
const clamp = (value) => Math.min(Math.max(value, 0), 1);
const between = (value, start, end) => clamp((value - start) / (end - start));
let frames = null;
let loading = false;
let frameRequest = 0;
let lastPosition = -1;

function loadFrames() {
  if (loading || frames || motion.matches) return;
  loading = true;
  const promises = Array.from({ length: 31 }, (_, index) => {
    const image = new Image();
    const filename = String(index).padStart(2, "0");
    image.src = `assets/images/scene_01/johny-silver%20glass/frame_${filename}_delay-0.07s.png`;
    return image.decode().then(() => image);
  });
  Promise.all(promises).then((images) => {
    frames = images;
    canvas.classList.add("frames-loaded");
    requestUpdate();
  }).catch((error) => {
    console.error("Les images de Johnny n'ont pas pu être chargées :", error);
  });
}

function drawFrames(position) {
  if (!frames) return;
  const width = Math.round(scene.clientWidth * Math.min(window.devicePixelRatio || 1, 2));
  const height = Math.round(scene.clientHeight * Math.min(window.devicePixelRatio || 1, 2));
  if (position === lastPosition && canvas.width === width && canvas.height === height) {
    return;
  }
  lastPosition = position;
  if (canvas.width !== width || canvas.height !== height) {
    canvas.width = width;
    canvas.height = height;
  }
  const first = Math.floor(position);
  const second = Math.min(first + 1, frames.length - 1);
  const blend = position - first;
  const image = frames[first];
  const scale = Math.min(width / image.naturalWidth, height / image.naturalHeight);
  const imageWidth = image.naturalWidth * scale;
  const imageHeight = image.naturalHeight * scale;
  const x = (width - imageWidth) * 0.495;
  const y = (height - imageHeight) * 0.5;

  context.clearRect(0, 0, width, height);
  context.globalAlpha = 1 - blend;
  context.drawImage(image, x, y, imageWidth, imageHeight);
  context.globalAlpha = blend;
  context.drawImage(frames[second], x, y, imageWidth, imageHeight);
  context.globalAlpha = 1;
}

function updateFromScroll() {
  frameRequest = 0;
  if (motion.matches) {
    canvas.style.transform = "";
    scene.style.removeProperty("--fondu-johnny");
    texts.forEach((text) => {
      text.style.opacity = "";
      text.style.transform = "";
    });
    return;
  }

  const distance = chapter.offsetHeight - scene.offsetHeight;
  const progress = distance > 0
    ? clamp(-chapter.getBoundingClientRect().top / distance)
    : 0;
  drawFrames(between(progress, 0, 2 / 3) * 30);

  const zoom = between(progress, 0.7, 0.98);
  canvas.style.transform = `scale(${1 + 15 * zoom * zoom})`;
  scene.style.setProperty("--fondu-johnny", between(progress, 0.92, 1));

  const ranges = [[0, 0.28], [0.32, 0.5], [0.53, 0.7]];
  texts.forEach((text, index) => {
    const phase = between(progress, ...ranges[index]);
    const opacity = Math.min(phase / 0.2, (1 - phase) / 0.2, 1);
    text.style.opacity = String(opacity);
    text.style.transform = `translateY(${phase < 0.2 ? (1 - phase / 0.2) * 40 : phase > 0.8 ? -(phase - 0.8) * 200 : 0}px)`;
  });
}

function requestUpdate() {
  if (!frameRequest) {
    frameRequest = window.requestAnimationFrame(updateFromScroll);
  }
}

const observer = new IntersectionObserver((entries) => {
  if (entries.some((entry) => entry.isIntersecting)) {
    loadFrames();
  }
}, { rootMargin: "100% 0px" });
observer.observe(chapter);
window.addEventListener("scroll", requestUpdate, { passive: true });
window.addEventListener("resize", requestUpdate);
motion.addEventListener("change", () => {
  if (!motion.matches) loadFrames();
  requestUpdate();
});
requestUpdate();