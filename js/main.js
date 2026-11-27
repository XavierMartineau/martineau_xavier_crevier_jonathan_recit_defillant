async function loadChapters() {
  const response = await fetch("data/data.json");
  if (!response.ok) {
    throw new Error(`Impossible de charger data/data.json (${response.status})`);
  }
  return await response.json();
}

function createChapter(chapter) {
  const section = document.createElement("section");
  section.id = chapter.id;

  const title = document.createElement("h2");
  title.textContent = chapter.titre;
  section.appendChild(title);

  return section;
}

async function init() {
  const chapters = await loadChapters();
  console.log(createChapter(chapters[0]));
}

init();
