# Cyberpunk — Les néons de demain

**Équipe :** Xavier Martineau et Jonathan Crevier

**Storyboard Figma :** [Consulter le storyboard](https://www.figma.com/design/PjgsYodgmZf3xYgz22xlmY/recit-defiant_xavier_jonathan?node-id=2-280&t=rB314cMJpWZzk5Og-1)

## Présentation

Ce projet est un récit Web interactif en sept chapitres. Les textes et les médias
sont chargés depuis `data/data.json`, puis assemblés par des modules JavaScript
et mis en scène avec des feuilles CSS propres à chaque chapitre. Le défilement
fait progresser l'histoire, les dialogues et certaines séquences visuelles.

### Sommaire

- [Parcours narratif](#parcours-narratif)
- [Le souci GitHub](#le-souci-github)
- [Accessibilité et mouvement réduit](#accessibilité-et-mouvement-réduit)
- [Crédits des médias](#crédits-des-médias)
- [Animations détaillées](#animations-détaillées)
- [Architecture du projet](#architecture-du-projet)
- [Modifier les données](#modifier-les-données-dun-chapitre)
- [Où trouver quoi](#où-trouver-quoi)

## Le souci GitHub

Cette vidéo documente un problème rencontré lors de l'utilisation de GitHub :

<video src="https://github.com/user-attachments/assets/78e49c00-2cdd-41df-aaa8-9982c3054242" controls>
  Votre navigateur ne prend pas en charge la lecture vidéo.
</video>

Optionnellement, vous pouvez visionner la vidéo sur Jumpshare :
[Voir la vidéo sur Jumpshare](https://jumpshare.com/s/2TuvIU535u47o7gboGFQ)

## Parcours narratif

| Chapitre | Titre                               | Mise en scène                                             |
| :------: | ----------------------------------- | --------------------------------------------------------- |
|    0     | Avant le premier souvenir           | Prologue vidéo et textes qui s'ajoutent au défilement     |
|    1     | Laisse-moi te raconter une histoire | Johnny, séquence de sprites et cinq répliques successives |
|    2     | Le band                             | Souvenirs du groupe et de ses débuts                      |
|    3     | Alt                                 | Afterlife, souvenirs et séquence du verre                 |
|    4     | Avant la tour                       | Préparation de la suite du récit                          |
|    5     | La guerre                           | Assaut, rotation du Malorian et récit de Johnny           |
|    6     | Voilà mon histoire                  | Conclusion du récit                                       |

## Crédits des médias

Les sources, auteurs et licences des médias utilisés sont recensés ci-dessous,
conformément aux [consignes de crédits des médias](https://tim-montmorency.com/compendium/582-511-web5/projets/recit-defilant/index.html#credits-des-medias).

| Média                                         | Chapitre | Source                                                                                                                                                                                                                                                     | Auteur                     |              Licence              |
| :-------------------------------------------- | :------: | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | :------------------------- | :-------------------------------: |
| Cyberpunk 2077 theme                          |    0     | [YouTube](https://youtu.be/o2r2PZp8YnA?si=uhUJHQoO8p9wuqZF)                                                                                                                                                                                                | Ruba / Marcin Przybyłowicz |  Licence YouTube standard (CDPR)  |
| Johnny Silverhand                             |    1     | [Tenor](https://tenor.com/fr/view/cyberpunk2077-keanu-we-have-a-city-to-burn-handsome-shades-off-gif-16336796)                                                                                                                                             | CD Projekt Red             | Usage équitable / Droits réservés |
| guitar concert Johnny Silverhand              |    2     | [Reddit](https://www.reddit.com/r/cyberpunkgame/comments/xriu6l/vs_concert_who_else_loved_this_side_job/?tl=fr#lightbox)                                                                                                                                   | CD Projekt Red             | Usage équitable / Droits réservés |
| Guitar red-blue                               |    2     | [Reddit](https://www.reddit.com/r/cyberpunkgame/comments/xriu6l/vs_concert_who_else_loved_this_side_job/?tl=fr#lightbox)                                                                                                                                   | CD Projekt Red             | Usage équitable / Droits réservés |
| Johnny Silverhand playing guitar              |    2     | [Tenor](https://tenor.com/fr/view/guitar-song-music-johnny-silverhand-johnny-gif-25309408)                                                                                                                                                                 | CD Projekt Red             | Usage équitable / Droits réservés |
| Lizzy's Bar                                   |    3     | [Pinterest](https://ca.pinterest.com/pin/397794579595128286/)                                                                                                                                                                                              | CD Projekt Red             | Usage équitable / Droits réservés |
| Afterlife                                     |    3     | [Fandom](https://cyberpunk.fandom.com/wiki/Afterlife?file=Afterlife_Infobox_CP2077.jpg)                                                                                                                                                                    | CD Projekt Red             |      CC-BY-SA (Wiki Fandom)       |
| Entrée de l'Afterlife                         |    3     | [Reddit](https://www.reddit.com/r/cyberpunkgame/comments/k14eb2/afterlife_the_bar_is_named_after_the_user_forums/#lightbox)                                                                                                                                | Auteur non précisé         |          Droits réservés          |
| Afterlife drink                               |    3     | [IGN](https://www.ign.com/wikis/cyberpunk-2077/Afterlife_Drink)                                                                                                                                                                                            | IGN / CD Projekt Red       |        Droits réservés IGN        |
| The Atlantis                                  |    3     | [ArtStation](https://lucashurtado.artstation.com/projects/2x5AnK)                                                                                                                                                                                          | Lucas Hurtado              |   © Lucas Hurtado (ArtStation)    |
| Lizzy's Bar (Alternative)                     |    3     | [Nexus Mods](https://www.nexusmods.com/cyberpunk2077/images/16376)                                                                                                                                                                                         | Nexus Mods user            |    Usage réservé communautaire    |
| The Johnny Silverhand (Cocktail)              |    3     | [Google](https://share.google/ZfsuxbA1i6hiW4HPD)                                                                                                                                                                                                           | CD Projekt Red             | Usage équitable / Droits réservés |
| Altiera Cunningham (ALT)                      |    3     | [Fandom](https://cyberpunk.fandom.com/wiki/Altiera_Cunningham?file=AltCunningham+Infobox+CP2077.png)                                                                                                                                                       | CD Projekt Red             |      CC-BY-SA (Wiki Fandom)       |
| Northside                                     |    4     | [Fandom](<https://cyberpunk.fandom.com/fr/wiki/Northside_(2077)?file=District_Industriel_de_Northside_%28Cyberpunk_2077%29.jpg>)                                                                                                                           | CD Projekt Red             |      CC-BY-SA (Wiki Fandom)       |
| Malorian Arms 3516                            |    5     | [Fandom](https://cyberpunk.fandom.com/wiki/Malorian_Arms_3516?file=Johnny_Silverhand%27s_Malorian_Database_CP2077.png)                                                                                                                                     | CD Projekt Red             |      CC-BY-SA (Wiki Fandom)       |
| Samurai temple                                |    5     | [DeviantArt](https://www.deviantart.com/8scorpion/art/Wallpaper-Cyberpunk-samurai-temple-lights-Arasaka-917657068)                                                                                                                                         | 8Scorpion                  |     © 8Scorpion (DeviantArt)      |
| Adam Smasher                                  |    5     | [Fandom](https://static.wikia.nocookie.net/cyberpunk/images/b/bc/CP77_Personnage_Adam_Smasher.png/revision/latest?cb=20241017084020&path-prefix=fr)                                                                                                        | CD Projekt Red             |      CC-BY-SA (Wiki Fandom)       |
| Saburo Arasaka                                |    5     | [Fandom](https://cyberpunk.fandom.com/wiki/Saburo_Arasaka?file=Infobox+Saburo+Arasaka2077.png)                                                                                                                                                             | CD Projekt Red             |      CC-BY-SA (Wiki Fandom)       |
| The Arasaka Tower                             |    5     | [Fandom](https://cyberpunk.fandom.com/fr/wiki/Tour_Arasaka?file=Cyberpunk_2077_Lieu_Tour_Arasaka.png)                                                                                                                                                      | CD Projekt Red             |      CC-BY-SA (Wiki Fandom)       |
| Night City                                    |    6     | [Reddit](https://www.reddit.com/media?url=https%3A%2F%2Fcf.preview.redd.it%2Fif-you-had-the-chance-to-go-live-in-night-city-for-the-rest-v0-7sqqyopqs4271.jpg%3Fwidth%3D1200%26format%3Dpjpg%26auto%3Dwebp%26s%3D8c7ec78a0f5d1fc66e3097c2d7545ffb18d7bdbf) | CD Projekt Red             | Usage équitable / Droits réservés |
| Porsche 911 Turbo                             |    6     | [Fandom](https://static.wikia.nocookie.net/cyberpunk/images/4/48/Porsche_911_Turbo_%28930%29_Database_CP2077.png/revision/latest?cb=20210222110630)                                                                                                        | CD Projekt Red / Porsche   |      CC-BY-SA (Wiki Fandom)       |
| This was the last time Rogue saw Johnny alive |    5     | [Reddit](https://www.reddit.com/r/cyberpunkgame/comments/1st53k7/this_was_the_last_time_rogue_saw_johnny_alive/)                                                                                                                                           | CD Projekt Red             | Usage équitable / Droits réservés |
| Théorie sur la scène de Johnny                |    5     | [Reddit](https://www.reddit.com/r/cyberpunkgame/comments/y41r06/i_have_a_theory_that_in_this_scene_johnny_was/#lightbox)                                                                                                                                   | CD Projekt Red             | Usage équitable / Droits réservés |

### Modèles 3D de référence

Ces modèles GLB sont conservés comme références et ne sont pas chargés par le
site. Les sources et licences ci-dessous proviennent des métadonnées intégrées
aux fichiers, sauf indication contraire.

| Fichier                                                      | Source                                                                                                                                                             | Auteur         | Licence                                                   |
| ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------ | -------------- | --------------------------------------------------------- |
| `assets/models/gafas_cyberpunk.glb`                          | [Sketchfab — GAFAS CYBERPUNK](https://sketchfab.com/3d-models/gafas-cyberpunk-0d2ccc1cfcbb4c52a3a8704692e28935)                                                    | josehigo27     | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| `assets/models/johny_silverhand_guitar.glb`                  | [Sketchfab — Johny Silverhand guitar](https://sketchfab.com/3d-models/johny-silverhand-guitar-9931a785b6b5403b9db4d58929f7698f)                                    | Sh0ma          | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| `assets/models/malorian_arms_3516.glb`                       | [Sketchfab — Malorian Arms 3516](https://sketchfab.com/3d-models/malorian-arms-3516-63270b9e7bd143118fc4800471506ba3)                                              | Damascus Flash | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| `assets/models/porsche_911_turbo_930_johnny_silverhands.glb` | [Sketchfab — Porsche 911 turbo 930 Johnny Silverhand's](https://sketchfab.com/3d-models/porsche-911-turbo-930-johnny-silverhands-25656a7a831442059de7a466f4a17692) | valvetin       | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| `assets/models/verre_whisky_lunettes_cyberpunk_textures.glb` | Aucune source intégrée aux métadonnées du fichier                                                                                                                  | Non indiqué    | Non indiquée                                              |

### Références des polices

Les polices sont conservées dans le dépôt, mais ne sont pas chargées par le
site actuellement. Les conditions indiquées sont celles des fichiers de
licence joints ou des pages sources.

| Police         | Auteur          | Source                                                          | Fichiers présents                  | Licence / conditions                                                                |
| -------------- | --------------- | --------------------------------------------------------------- | ---------------------------------- | ----------------------------------------------------------------------------------- |
| Deltha         | Vultype         | [1001Fonts](https://www.1001fonts.com/deltha-font.html)         | OTF, TTF                           | Usage personnel gratuit; voir `assets/fonts/deltha/ATTENTION THIS LICENSE TERM.pdf` |
| Cyberform Demo | Limitype        | [1001Fonts](https://www.1001fonts.com/cyberform-demo-font.html) | OTF, OTF Oblique                   | Démo gratuite pour usage personnel; version commerciale sur le site de Limitype     |
| Glitch Goblin  | GGBotNet        | [1001Fonts](https://www.1001fonts.com/glitch-goblin-font.html)  | OTF, TTF                           | [SIL Open Font License 1.1](https://openfontlicense.org/)                           |
| Corptic DEMO   | Pandeka Foundry | [1001Fonts](https://www.1001fonts.com/corptic-demo-font.html)   | OTF                                | Usage personnel seulement; licences commerciales disponibles auprès de l'auteur     |
| SAIBA-45       | Yuurin Bee      | [1001Fonts](https://www.1001fonts.com/saiba-45-font.html)       | OTF, TTF, versions Outline OTF/TTF | Gratuit pour usage commercial selon la page source                                  |

Les références et fichiers de licence des polices sont aussi répertoriés dans
[assets/fonts/fonts.md](assets/fonts/fonts.md).

### Types et formats des médias

Le format d'origine est indiqué lorsqu'il est connu depuis la source ou les
métadonnées. Pour les références en ligne qui ne précisent pas le format du
fichier téléchargé, il est noté comme non indiqué plutôt que supposé.

| Type de média                | Format d'origine                                                                              | Format actuel dans le dépôt              | Détails                                                                                           |
| ---------------------------- | --------------------------------------------------------------------------------------------- | ---------------------------------------- | ------------------------------------------------------------------------------------------------- |
| Images fixes                 | JPEG, PNG ou autre format selon la source; format exact non indiqué pour plusieurs références | WebP (`.webp`)                           | 76 images; conversions et compressions regroupées dans `assets/images/`                           |
| Séquences d'images / sprites | Animation ou vidéo en ligne; format source non indiqué pour toutes les séquences              | Images WebP (`.webp`)                    | Images extraites et organisées en séquences                                                       |
| Vidéo du prologue            | Format source non indiqué                                                                     | WebM (`.webm`) et affiche WebP (`.webp`) | Vidéo convertie/compressée; affiche extraite                                                      |
| Capture du souci GitHub      | MP4 (`.mp4`)                                                                                  | MP4 (`.mp4`)                             | Fichier `assets/video/github-soucis-2026-12-09.mp4`; une copie est aussi référencée sur Jumpshare |
| Modèles 3D                   | GLB / glTF 2.0 pour les modèles Sketchfab; format source non indiqué pour le modèle du verre  | GLB (`.glb`)                             | 5 fichiers dans `assets/models/`; conservés comme références                                      |
| Polices                      | OTF et TTF                                                                                    | OTF et TTF                               | Fichiers fournis conservés sans conversion                                                        |
| Musique Cyberpunk 2077       | Vidéo musicale en ligne sur YouTube                                                           | Aucun fichier audio local                | Référence externe uniquement                                                                      |

## Animation du chapitre 0

Le prologue présente une vidéo en boucle avec une image d'affiche de secours.
Quand ScrollTrigger est disponible, la vidéo est mise en pause hors écran.
Avec les animations activées et les timelines CSS prises en charge, les huit
phrases du récit sont masquées au départ, puis apparaissent une à une et restent
empilées pendant le défilement. En mouvement réduit ou sans timelines CSS,
toute l'histoire reste visible dans le flux normal.

## Animation du chapitre 1

Les 45 images disponibles de Johnny défilent au scroll. Le zoom commence
lorsqu'il touche ses lunettes et continue pendant qu'il les retire. La source
ne contient pas de frame 41 : la transition relie les images 40 et 42.
Les cinq répliques apparaissent progressivement sous le titre, à gauche, et
restent visibles en remontant dans la scène. En mouvement réduit, elles sont
présentées ensemble dans le flux normal de la page.

## Navigation des chapitres

La navigation et la barre de progression restent en bas de l'écran. Les scènes
épinglées réservent leur hauteur pour garder les dialogues au-dessus des commandes.
Les recalculs liés au chargement des médias sont regroupés par image d'animation ;
la navigation actualise son chapitre seulement lorsque celui-ci change.

## Contenu des chapitres

Les titres, textes, médias et identifiants viennent de `data/data.json`. Les
modules de `js/chapitre/` construisent les scènes et les feuilles CSS des
chapitres pilotent leurs animations.

GSAP et ScrollTrigger sont chargés depuis jsDelivr pour les effets de
défilement complémentaires : une connexion Internet est nécessaire pour ces
effets. Le contenu et les animations CSS restent disponibles sans GSAP. Les
animations au défilement sont désactivées en mode mouvement réduit.

## Accessibilité et mouvement réduit

- Le lien « Passer la navigation » mène directement au récit.
- La navigation des chapitres est utilisable au clavier : flèches gauche/droite,
  `Début`, `Fin`, puis `Entrée` pour ouvrir un chapitre.
- Les noms des chapitres, l'état actif et la progression sont annoncés avec des
  libellés accessibles et des attributs ARIA.
- Lorsque le système demande de réduire les animations, les timelines de
  défilement et les animations GSAP ne sont pas lancées. Les textes restent
  visibles dans le flux normal ; les médias animés conservent une pose fixe ou
  une image d'affiche.
- Sans prise en charge des timelines CSS, les contenus restent lisibles et
  défilables normalement.

## Animations détaillées

Les animations narratives reposent d'abord sur CSS et sur les timelines de
défilement natives. GSAP/ScrollTrigger est facultatif et sert aux comportements
complémentaires qui le demandent. Les scènes épinglées réservent leur espace
dans la page afin que le défilement reste cohérent avec la progression de la
navigation.

## Animation du chapitre 3

Le verre et les lunettes utilisent cinq planches WebP transparentes extraites
d'une vidéo. Elles couvrent 0 à 15 s
à 10 images par seconde, avec 31 images de 640 × 480 par planche (grille 8 × 4).
Les images se trouvent dans `assets/images/scene_03/`. Un canvas ne dessine
que la pose courante et charge les planches à la demande
pour éviter de rendre simultanément les cinq grandes images.
Le scroll marque les six arrêts aux images de 0, 3, 6, 9, 12 et 15 s ; les
souvenirs et les dialogues de Johnny et Alt apparaissent à chaque palier.
L'entrée de l'Afterlife ouvre le chapitre, puis les portraits alternent selon
la personne qui parle.
En animations réduites ou sans prise en charge des timelines CSS, les souvenirs
et leurs dialogues restent accessibles en défilement normal.

## Animation du chapitre 5

La rotation utilise quatre planches WebP extraites d'une vidéo agrandie, avec
un masque alpha pour conserver la transparence.
Dans `assets/images/scene_05/`, chaque planche contient 46 images de
480 × 306 pixels, disposées sur une grille de 10 × 5. Un canvas affiche
uniquement la pose courante et charge les planches à la demande. La dernière
image reprend la pose initiale pour fermer la rotation.
Le titre et les trois textes de l'introduction de Johnny apparaissent
progressivement dans une ambiance bleutée sur `Background_07.webp`, avant la
première rotation. Les deux souvenirs de combat
`Araska-johny.webp` et `Johny_fight.webp` se superposent ensuite au défilement.
Huit bulles du récit de Johnny apparaissent sur chaque palier, alternativement
depuis la gauche et la droite. Le parcours animé occupe 40 hauteurs d'écran.
En mode animations réduites, les bulles restent affichées sous les images.

## Architecture du projet

| Dossier ou fichier                  | Rôle                                                               |
| ----------------------------------- | ------------------------------------------------------------------ |
| `index.html`                        | Document principal, navigation accessible et points de montage     |
| `data/data.json`                    | Identifiants, titres, textes, médias et données des scènes         |
| `js/main.js`                        | Chargement des données et création des sept sections               |
| `js/chapitre/`                      | Construction de l'interface et comportements propres aux chapitres |
| `js/navigation.js`                  | Navigation au clavier, chapitre courant et progression             |
| `js/scroll-sprites.js`              | Chargement et dessin des planches de sprites dans un canvas        |
| `css/commun.css`                    | Variables, styles de base et composants narratifs communs          |
| `css/chapitres/`                    | Mise en page et animations de chaque scène                         |
| `assets/images/` et `assets/video/` | Images, séquences et vidéos du récit                               |
| `documentations/`                   | Cahier des charges et journaux de projet                           |

## Repères dans le projet

- `index.html` fournit le document, la navigation accessible et le conteneur vide
  dans lequel les chapitres sont insérés.
- `js/main.js` charge `data/data.json`, choisit le module correspondant à chaque
  numéro de chapitre et construit les sections dans l'ordre des données.
- `js/navigation.js` suit la section visible, synchronise le menu et actualise la
  barre de progression. Il attend l'insertion des chapitres avant de s'initialiser.
- `js/chapitre/chapitre_N.js` transforme les données d'un chapitre en éléments
  HTML. La fonction `createMedia` construit son contenu ; certains modules
  proposent aussi `animate` pour les effets GSAP facultatifs.
- `css/style.css` importe les styles communs, les styles de chaque chapitre,
  puis ceux de la navigation. Les règles propres à une scène se trouvent dans
  `css/chapitres/ch-NN.css`.
- `assets/images/` et `assets/video/` regroupent les médias
  référencés par les données et les styles. Les chemins de médias sont relatifs
  à la racine du site.
- `assets/fonts/` conserve des polices de référence et leurs licences ; le site
  utilise actuellement Segoe UI ou une police système de remplacement.
- `documentations/` contient le cahier des charges et les journaux de projet ;
  les crédits et les détails de certaines animations sont documentés dans ce fichier.

## Modifier les données d'un chapitre

Les textes, titres, identifiants et chemins de médias sont déclarés dans
`data/data.json`. Chaque entrée possède un identifiant HTML (`id`) et un numéro
(`numero`) : ce numéro doit correspondre à la position du module dans le tableau
`chapterModules` de `js/main.js`. Les structures détaillées diffèrent selon le
chapitre ; il faut donc conserver les noms de propriétés attendus par son module
JavaScript (par exemple `medias`, `contenu.plans`, `repliques` ou `textes`).

Le fichier de données est du JSON strict : les commentaires `//` et `/* ... */`
ne sont pas permis et provoqueraient une erreur de chargement. Les explications
sur sa structure se trouvent ici ; les libellés accessibles des images restent
dans leur propriété `alt`.

## Où trouver quoi

| Élément                                                                                        | Chapitre                           | Fichier et ligne                                                                                                                                                             | Qui                                                                                                                                                 |
| ---------------------------------------------------------------------------------------------- | ---------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------- |
| Dataviz et appel à l'API (temps de lecture, progression, heure de Toronto)                     | Global                             | `index.html:142-175`; `js/dataviz.js:1-10, 205-230`                                                                                                                          | Jonathan (cahier des charges)                                                                                                                       |
| Chargement et usage de GSAP / ScrollTrigger                                                    | Global; effets dans les chapitres  | `index.html:171-172`; `js/main.js:83-124`; animations propres aux chapitres dans `js/chapitre/`                                                                              | Équipe; chaque personne prend en charge ses chapitres                                                                                               |
| Moment surprenant : révélation que Johnny raconte son histoire au-dessus de son propre cadavre | 0-1                                | `data/data.json:9, 28`; contexte dans `documentations/CAHIER-DES-CHARGES.md:13`                                                                                              | Xavier                                                                                                                                              |
| Navigateur des chapitres (JavaScript, pas Vue)                                                 | 0-6                                | `index.html:19-114`; `js/navigation.js:71-121, 186-244, 305-353`                                                                                                             | Xavier et Jonathan                                                                                                                                  |
| Barre de progression (JavaScript, pas Vue)                                                     | Global                             | `index.html:116-136`; `js/navigation.js:138-149`                                                                                                                             | Xavier et Jonathan                                                                                                                                  |
| Panneau de l'équipe (annoncé comme Vue, équipe de 3)                                           | —                                  | Non présent dans l'interface; le cahier identifie une équipe de deux (`documentations/CAHIER-DES-CHARGES.md:3, 117-122`)                                                     | Non réalisé                                                                                                                                         |
| Médias animables                                                                               | 1, 3 et 5                          | Johnny : `js/chapitre/chapitre_1.js`; verre : `js/chapitre/chapitre_3.js:105-118`; Malorian : `js/chapitre/chapitre_5.js:64-77`; moteur commun : `js/scroll-sprites.js:2-66` | Xavier. Un SVG animé était prévu pour Jonathan (`documentations/CAHIER-DES-CHARGES.md:118`), mais n'est pas présent dans l'implémentation actuelle. |
| Mouvement réduit                                                                               | Global et animations des chapitres | `js/main.js:99-103`; `js/scroll-sprites.js:9`; `css/commun.css:129`; `css/navigation.css:300, 392`                                                                           | Équipe                                                                                                                                              |
