// ============================================================================
// portraits.js — Un portrait par prise de parole : l'image suit celui qui parle
// ============================================================================

const PORTRAITS = {
  johnny: {
    src: "assets/images/images_communes/Personnage_01.webp",
    classe: "portrait-johnny",
    alt: "Portrait de Johnny Silverhand",
  },
  alt: {
    src: "assets/images/images_communes/Personnage_06.webp",
    classe: "portrait-alt",
    alt: "Portrait d'Alt Cunningham",
  },
};

// Regroupe les répliques consécutives d'un même personnage et crée un portrait
// par groupe. `apparitions` donne, pour chaque réplique, son décalage (en %)
// dans la timeline du souvenir ; le CSS s'en sert pour échanger les portraits.
export function ajouterPortraits(bloc, numero, repliques, apparitions) {
  const groupes = [];
  repliques.forEach((r, i) => {
    const dernier = groupes[groupes.length - 1];
    if (dernier && dernier.auteur === r.auteur) return;
    groupes.push({ auteur: r.auteur, debut: i });
  });

  groupes.forEach((groupe, i) => {
    const portrait = PORTRAITS[groupe.auteur];
    if (!portrait) return;
    const suivant = groupes[i + 1];
    const img = document.createElement("img");
    img.className = `personnageCh0${numero} ${portrait.classe} portrait-tour` +
      (suivant ? "" : " portrait-dernier");
    img.src = portrait.src;
    img.alt = portrait.alt;
    img.style.setProperty("--p-in", `${apparitions[groupe.debut]}%`);
    if (suivant) img.style.setProperty("--p-out", `${apparitions[suivant.debut]}%`);
    bloc.appendChild(img);
  });
}
