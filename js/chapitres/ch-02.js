export const chapterClass = "Cha02";

export function createMedia(chapter) {
  return `
<div class="imagesCh imagesCh02">
  <div class="souvenirCh02 souvenir-un">
    <img
      class="fondCh02"
      src="assets/images/scene_02/Background_06.png"
      alt="Scène de concert avec Johnny sur scène"
    />
    <img
      class="personnageCh02 portrait-johnny"
      src="assets/images/images_communes/Personnage_01.png"
      alt=""
    />
    <div class="parolesCh02">
      <p class="repliqueCh02 johnny">
        <span>Johnny</span> Les amplis hurlent et la foule frappe le sol
        en rythme. Je prends la scène comme un champ de bataille.
      </p>
    </div>
  </div>
  <div class="souvenirCh02 souvenir-deux">
    <img
      class="fondCh02"
      src="assets/images/scene_02/Background_06.png"
      alt="Lumières rouges et fumée du concert"
    />
    <img
      class="personnageCh02 portrait-alt"
      src="assets/images/images_communes/Personnage_06.png"
      alt=""
    />
    <div class="parolesCh02">
      <p class="repliqueCh02 alt">
        <span>Alt</span> Entre les lumières rouges et les éclats de
        fumée, le concert devient une déclaration de guerre contre Night
        City.
      </p>
    </div>
  </div>
  <div class="souvenirCh02 souvenir-trois">
    <img
      class="fondCh02"
      src="assets/images/scene_02/Background_08.png"
      alt="Vitrine d'instruments du groupe"
    />
    <img
      class="personnageCh02 portrait-johnny"
      src="assets/images/images_communes/Personnage_01.png"
      alt=""
    />
    <div class="parolesCh02">
      <p class="repliqueCh02 johnny">
        <span>Johnny</span> À gauche et à droite, les visages qui
        m'entourent me rappellent que cette nuit va laisser une
        cicatrice dans chaque souvenir.
      </p>
    </div>
  </div>
</div>
  `;
}
