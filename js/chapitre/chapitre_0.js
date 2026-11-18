const section = document.getElementById("Chap00");
const scene = section?.querySelector(".imagesCh00");
const video = section?.querySelector("#prologue-video");
const texts = section?.querySelectorAll(".prologue-texte");

if (!section || !scene || !(video instanceof HTMLVideoElement) || !texts?.length) {
  throw new Error("Les éléments du prologue sont introuvables.");
}

const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
let frameRequest = 0;

function updateFromScroll() {
  frameRequest = 0;
  if (motion.matches) {
    texts.forEach((text) => {
      text.style.opacity = "";
      text.style.transform = "";
    });
    return;
  }

  const distance = section.offsetHeight - scene.offsetHeight;
  const progress = distance > 0
    ? Math.min(Math.max(-section.getBoundingClientRect().top / distance, 0), 1)
    : 0;
  texts.forEach((text, index) => {
    const reveal = Math.min(Math.max((progress - 0.08 - index * 0.25) / 0.2, 0), 1);
    text.style.opacity = String(reveal);
    text.style.transform = `translateX(${(1 - reveal) * 100}px)`;
  });
}

function requestUpdate() {
  if (!frameRequest) {
    frameRequest = window.requestAnimationFrame(updateFromScroll);
  }
}

function updateMotionPreference() {
  if (motion.matches) {
    video.pause();
    video.currentTime = 0;
  } else {
    video.play().catch((error) => {
      console.error("La vidéo du prologue ne peut pas être lancée :", error);
    });
  }
  requestUpdate();
}

window.addEventListener("scroll", requestUpdate, { passive: true });
window.addEventListener("resize", requestUpdate);
motion.addEventListener("change", updateMotionPreference);
updateMotionPreference();
