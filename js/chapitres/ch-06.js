export const chapterClass = "Cha06";

export function createMedia(chapter) {
  return `
<div class="imagesCh imagesCh06">
  <div class="souvenirCh06">
    <img
      class="fondCh06"
      src="assets/images/scene_06/Background_04.png"
      alt="Décor principal du chapitre 6"
    />
    <img
      class="personnageCh06 portrait-johnny"
      src="assets/images/images_communes/Personnage_01.png"
      alt="Portrait de Johnny"
    />
    <div class="parolesCh06">
      <p class="repliqueCh06 johnny">
        <span>Johnny</span> Première réplique d'ouverture du chapitre
        six.
      </p>
      <p class="repliqueCh06 johnny">
        <span>Johnny</span> Deuxième réplique qui s'ajoute juste en
        dessous au fil du défilement.
      </p>
      <p class="repliqueCh06 johnny">
        <span>Johnny</span> Troisième réplique qui complète le récit
        sans effacer les précédentes.
      </p>
    </div>
  </div>
</div>
  `;
}
