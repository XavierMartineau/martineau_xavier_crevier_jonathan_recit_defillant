export const chapterClass = "Cha04";

export function createMedia(chapter) {
  return `
<div class="imagesCh imagesCh04">
  <div class="souvenirCh04 souvenir-un">
    <img
      class="fondCh04"
      src="assets/images/scene_04/Background_01.png"
      alt="Vue de Night City sous les néons"
    />
    <img
      class="personnageCh04 portrait-johnny"
      src="assets/images/images_communes/Personnage_01.png"
      alt=""
    />
    <div class="parolesCh04">
      <p class="repliqueCh04 johnny">
        <span>Johnny</span> Samurai tournait de salle en salle, et à
        chaque concert la foule grossissait. Night City commençait à
        entendre notre nom.
      </p>
      <p class="repliqueCh04 alt">
        <span>Alt</span> Ton nom, surtout. Les affiches étaient à ta
        gloire, les ennuis aussi.
      </p>
      <p class="repliqueCh04 johnny">
        <span>Johnny</span> Je croyais qu'on chantait pour changer les
        choses. En réalité, on préparait la ville à autre chose.
      </p>
    </div>
  </div>
  <div class="souvenirCh04 souvenir-deux">
    <img
      class="fondCh04"
      src="assets/images/scene_04/Background_02.png"
      alt="Rues sombres de Night City plongées dans la brume"
    />
    <img
      class="personnageCh04 portrait-alt"
      src="assets/images/images_communes/Personnage_06.png"
      alt=""
    />
    <div class="parolesCh04">
      <p class="repliqueCh04 alt">
        <span>Alt</span> Les corpos ont commencé à s'intéresser de près.
        Nos contrats ont disparu, nos contacts ont coupé.
      </p>
      <p class="repliqueCh04 johnny">
        <span>Johnny</span> Kang Tao, Militech, Arasaka… peu importe le
        logo, c'était la même main sur nos épaules.
      </p>
      <p class="repliqueCh04 alt">
        <span>Alt</span> Ce soir-là, j'ai compris que la musique ne
        serait plus jamais notre seul champ de bataille.
      </p>
    </div>
  </div>
  <div class="souvenirCh04 souvenir-trois">
    <img
      class="fondCh04"
      src="assets/images/scene_04/Background_01.png"
      alt="La tour Arasaka à l'horizon de Night City"
    />
    <img
      class="personnageCh04 portrait-johnny"
      src="assets/images/images_communes/Personnage_01.png"
      alt=""
    />
    <div class="parolesCh04">
      <p class="repliqueCh04 johnny">
        <span>Johnny</span> On a arrêté de jouer pour répondre à ceux
        qui nous menaçaient. La guerre n'était plus une métaphore.
      </p>
      <p class="repliqueCh04 alt">
        <span>Alt</span> Si tu descends dans cette tour, tu n'en
        remonteras peut-être pas.
      </p>
      <p class="repliqueCh04 johnny">
        <span>Johnny</span> Je le savais. Mais laisser Arasaka gagner
        sans riposter, c'était une autre forme de mourir.
      </p>
    </div>
  </div>
</div>
  `;
}
