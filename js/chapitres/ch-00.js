export const chapterClass = "Cha00";

export function createMedia(chapter) {
  return `
<div class="imagesCh imagesCh00">
  <video
    id="prologue-video"
    class="imageCh0001 layer-bg"
    autoplay
    loop
    muted
    playsinline
    preload="auto"
    poster="assets/images/scene_00/menu_principal/frame_000006.webp"
    role="img"
    aria-label="Séquence d'ouverture aux néons de Night City"
  >
    <source
      src="assets/video/scene_0/Intro-acceuil-v2.mp4"
      type="video/mp4"
    />
  </video>
  <div class="chapter-content contentCh00">
    <div class="prologue-titre">
      <h1 class="chapter-title Title00">Avant le premier souvenir</h1>
      <p>Night City s'éveille dans un déluge de néons.</p>
    </div>
    <div class="prologue-textes">
      <div class="prologue-texte">
        <p>
          Johnny se tient au-dessus de son propre cadavre et s'apprête à
          raconter une histoire fictive de sa vie.
        </p>
      </div>
      <div class="prologue-texte">
        <p>
          Derrière les lumières de la ville se cachent des souvenirs,
          des rencontres et des choix impossibles à oublier.
        </p>
      </div>
      <div class="prologue-texte">
        <p>
          Défile pour suivre Johnny à travers son récit, un souvenir à
          la fois.
        </p>
      </div>
    </div>
  </div>
</div>
  `;
}
