const chapters = Array.from(document.querySelectorAll("#recit > .chapter"));
const chapterLinks = Array.from(
  document.querySelectorAll("[data-chapter-link]"),
);
const readingHeader = document.querySelector(".reading-header");

if (readingHeader) {
  function updateReadingHeaderHeight() {
    document.documentElement.style.setProperty(
      "--hauteur-navigation",
      `${readingHeader.getBoundingClientRect().height}px`,
    );
  }

  if ("ResizeObserver" in window) {
    new ResizeObserver(updateReadingHeaderHeight).observe(readingHeader, {
      box: "border-box",
    });
  }
  window.addEventListener("resize", updateReadingHeaderHeight);
  updateReadingHeaderHeight();
}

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

// DÉBUT barre de progression
{
  const sections = Array.from(document.querySelectorAll("#recit > .chapter"));
  const links = Array.from(document.querySelectorAll("[data-chapter-link]"));
  const currentChapter = document.querySelector("#chapter-current");
  const currentChapterTitle = document.querySelector("#chapter-title");
  const progressRow = document.querySelector(".reading-progress-row");
  const progressBar = document.querySelector("#reading-progress");
  const progressFill = progressBar?.querySelector(".reading-progress__fill");

  if (
    sections.length &&
    links.length === sections.length &&
    currentChapter &&
    currentChapterTitle &&
    progressRow &&
    progressBar &&
    progressFill
  ) {
    let scheduled = false;

    function updateProgressBar() {
      scheduled = false;
      const viewportMiddle = window.innerHeight / 2;
      let activeIndex = sections.findIndex((section) => {
        const bounds = section.getBoundingClientRect();
        return bounds.top <= viewportMiddle && bounds.bottom > viewportMiddle;
      });

      if (activeIndex === -1) {
        activeIndex = window.scrollY < sections[0].offsetTop ? 0 : sections.length - 1;
      }

      currentChapter.textContent = String(activeIndex);
      currentChapterTitle.textContent =
        links[activeIndex].querySelector(".chapter-nav__label").textContent;
      const chapterColor = getComputedStyle(links[activeIndex])
        .getPropertyValue("--chapter-color");
      progressRow.style.setProperty("--chapter-color", chapterColor.trim());

      const scrollableHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollableHeight > 0
        ? Math.min(1, Math.max(0, window.scrollY / scrollableHeight))
        : 0;

      progressBar.setAttribute("aria-valuenow", String(Math.round(progress * 100)));
      progressFill.style.setProperty("--reading-progress", String(progress));
    }

    function scheduleProgressUpdate() {
      if (!scheduled) {
        scheduled = true;
        window.requestAnimationFrame(updateProgressBar);
      }
    }

    window.addEventListener("scroll", scheduleProgressUpdate, { passive: true });
    window.addEventListener("resize", scheduleProgressUpdate);
    window.addEventListener("load", scheduleProgressUpdate, { once: true });
    updateProgressBar();
  }
}
// FIN barre de progression

