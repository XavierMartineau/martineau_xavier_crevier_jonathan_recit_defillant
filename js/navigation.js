const chapters = Array.from(document.querySelectorAll("#recit > .chapter"));
const chapterLinks = Array.from(
  document.querySelectorAll("[data-chapter-link]"),
);

if (chapters.length && chapterLinks.length) {
  let scheduled = false;

  // NAVIGATION DES CHAPITRES : met en évidence le lien du chapitre actif.
  function updateChapterLinks(activeIndex) {
    chapterLinks.forEach((link, index) => {
      if (index === activeIndex) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  function updateNavigation() {
    scheduled = false;
    const viewportMiddle = window.innerHeight / 2;
    let activeIndex = chapters.findIndex((chapter) => {
      const bounds = chapter.getBoundingClientRect();
      return bounds.top <= viewportMiddle && bounds.bottom > viewportMiddle;
    });

    if (activeIndex === -1) {
      activeIndex =
        window.scrollY < chapters[0].offsetTop ? 0 : chapters.length - 1;
    }

    updateChapterLinks(activeIndex);
  }

  function scheduleUpdate() {
    if (!scheduled) {
      scheduled = true;
      window.requestAnimationFrame(updateNavigation);
    }
  }

  window.addEventListener("scroll", scheduleUpdate, { passive: true });
  window.addEventListener("resize", scheduleUpdate);
  window.addEventListener("load", scheduleUpdate, { once: true });
  updateNavigation();
}
