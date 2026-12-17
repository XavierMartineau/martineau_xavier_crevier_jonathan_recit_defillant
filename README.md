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

[Lire la vidéo dans le lecteur GitHub](https://github.com/XavierMartineau/martineau_xavier_crevier_jonathan_recit_defillant/blob/main/assets/video/github-soucis-2026-12-09.mp4)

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

Inventaire des médias affichés par le site, selon les
[consignes de crédits](https://tim-montmorency.com/compendium/582-511-web5/projets/recit-defilant/index.html#credits-des-medias).
Les liens déjà présents dans les crédits sont conservés comme pistes lorsque
leur correspondance exacte avec le fichier reste à confirmer. Les sources,
auteurs et droits marqués « à vérifier » doivent être complétés par l'équipe :
la licence d'un site ou d'un modèle ne prouve pas les droits sur toute image
qu'il héberge ou sur les personnages représentés.

| Média utilisé                                                                                                         | Chapitre | Source                                                                                                                                                                                                                                                                                                             | Auteur                                           | Licence / droits                                                                            | Modifié ?                                                                    |
| --------------------------------------------------------------------------------------------------------------------- | :------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------ | ------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------- |
| `assets/video/scene_0/Intro-acceuil-v2.webm` et son affiche `assets/images/scene_00/menu_principal/frame_000006.webp` |    0     | Source vidéo à vérifier; ancien crédit musical : [YouTube](https://youtu.be/o2r2PZp8YnA?si=uhUJHQoO8p9wuqZF), correspondance à vérifier                                                                                                                                                                            | À vérifier                                       | À vérifier                                                                                  | Vidéo convertie en WebM et compressée; affiche extraite                      |
| `assets/images/scene_01/Fond.webp`                                                                                    |    1     | À retrouver                                                                                                                                                                                                                                                                                                        | À vérifier                                       | À vérifier                                                                                  | Conversion WebP                                                              |
| `assets/images/scene_01/johny-silver glass/frame_*.webp`                                                              |    1     | [Tenor](https://tenor.com/fr/view/cyberpunk2077-keanu-we-have-a-city-to-burn-handsome-shades-off-gif-16336796), correspondance à confirmer                                                                                                                                                                         | À vérifier                                       | À vérifier                                                                                  | Séquence découpée en images WebP                                             |
| `assets/images/scene_02/Background_06.webp` et `Background_08.webp`                                                   |    2     | [Reddit](https://www.reddit.com/r/cyberpunkgame/comments/xriu6l/vs_concert_who_else_loved_this_side_job/?tl=fr#lightbox), correspondance de chaque image à confirmer                                                                                                                                               | À vérifier                                       | À vérifier                                                                                  | Conversion WebP                                                              |
| `assets/images/images_communes/Personnage_01.webp` (Johnny)                                                           |   2-6    | À retrouver                                                                                                                                                                                                                                                                                                        | À vérifier                                       | À vérifier                                                                                  | Conversion WebP; détourage et autres modifications à vérifier                |
| `assets/images/images_communes/Personnage_06.webp` (Alt)                                                              |   2-4    | [Fandom](https://cyberpunk.fandom.com/wiki/Altiera_Cunningham?file=AltCunningham+Infobox+CP2077.png), correspondance à confirmer                                                                                                                                                                                   | À vérifier                                       | À vérifier                                                                                  | Conversion WebP; détourage et autres modifications à vérifier                |
| `assets/images/scene_03/Afterlife-bar.webp`                                                                           |    3     | [Reddit](https://www.reddit.com/r/cyberpunkgame/comments/k14eb2/afterlife_the_bar_is_named_after_the_user_forums/#lightbox), correspondance à confirmer                                                                                                                                                            | À vérifier                                       | À vérifier                                                                                  | Conversion WebP                                                              |
| `assets/images/scene_03/Afterlife.webp`                                                                               |    3     | [Fandom](https://cyberpunk.fandom.com/wiki/Afterlife?file=Afterlife_Infobox_CP2077.jpg), correspondance à confirmer                                                                                                                                                                                                | À vérifier                                       | À vérifier                                                                                  | Conversion WebP                                                              |
| `assets/images/scene_03/Afterlife_Drink.webp`                                                                         |    3     | [IGN](https://www.ign.com/wikis/cyberpunk-2077/Afterlife_Drink), correspondance à confirmer                                                                                                                                                                                                                        | À vérifier                                       | À vérifier                                                                                  | Conversion WebP                                                              |
| `assets/images/scene_03/Atlentis.webp`                                                                                |    3     | [ArtStation](https://lucashurtado.artstation.com/projects/2x5AnK), correspondance à confirmer                                                                                                                                                                                                                      | Lucas Hurtado, attribution à confirmer           | À vérifier                                                                                  | Conversion WebP                                                              |
| `assets/images/scene_03/LizzBar.webp` et `Background_11.webp`                                                         |    3     | [Pinterest](https://ca.pinterest.com/pin/397794579595128286/) et [Nexus Mods](https://www.nexusmods.com/cyberpunk2077/images/16376), correspondance de chaque image à confirmer                                                                                                                                    | À vérifier                                       | À vérifier                                                                                  | Conversion WebP                                                              |
| `assets/images/scene_03/verre-pose-initiale.webp` et `verre-rotation-01.webp` à `verre-rotation-05.webp`              |    3     | Vidéo d'origine et modèle du verre à identifier; modèle de lunettes de référence : [Sketchfab](https://sketchfab.com/3d-models/gafas-cyberpunk-0d2ccc1cfcbb4c52a3a8704692e28935), utilisation à confirmer                                                                                                          | À vérifier; modèle de référence : josehigo27     | À vérifier; modèle de référence : [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) | Images transparentes extraites d'une vidéo et assemblées en planches         |
| `assets/images/scene_04/Background_02.webp`                                                                           |    4     | [Fandom — Northside](<https://cyberpunk.fandom.com/fr/wiki/Northside_(2077)?file=District_Industriel_de_Northside_%28Cyberpunk_2077%29.jpg>), correspondance à confirmer                                                                                                                                           | À vérifier                                       | À vérifier                                                                                  | Conversion WebP                                                              |
| `assets/images/scene_05/Araska-johny.webp` et `Johny_fight.webp`                                                      |    5     | [Reddit — scène de Rogue](https://www.reddit.com/r/cyberpunkgame/comments/1st53k7/this_was_the_last_time_rogue_saw_johnny_alive/) et [Reddit — scène de Johnny](https://www.reddit.com/r/cyberpunkgame/comments/y41r06/i_have_a_theory_that_in_this_scene_johnny_was/), correspondance de chaque image à confirmer | À vérifier                                       | À vérifier                                                                                  | Conversion WebP                                                              |
| `assets/images/scene_05/Background_07.webp`                                                                           |    5     | [DeviantArt](https://www.deviantart.com/8scorpion/art/Wallpaper-Cyberpunk-samurai-temple-lights-Arasaka-917657068), correspondance à confirmer                                                                                                                                                                     | 8Scorpion, attribution à confirmer               | À vérifier                                                                                  | Conversion WebP                                                              |
| `assets/images/scene_05/Cyberpunk_2077_Lieu_Tour_Arasaka.webp`                                                        |   4-5    | [Fandom](https://cyberpunk.fandom.com/fr/wiki/Tour_Arasaka?file=Cyberpunk_2077_Lieu_Tour_Arasaka.png), correspondance à confirmer                                                                                                                                                                                  | À vérifier                                       | À vérifier                                                                                  | Conversion WebP                                                              |
| `assets/images/scene_05/Personnage_03.webp` (Saburo)                                                                  |    5     | [Fandom](https://cyberpunk.fandom.com/wiki/Saburo_Arasaka?file=Infobox+Saburo+Arasaka2077.png), correspondance à confirmer                                                                                                                                                                                         | À vérifier                                       | À vérifier                                                                                  | Conversion WebP; détourage et autres modifications à vérifier                |
| `assets/images/images_communes/Personnage_02.webp` (Adam Smasher)                                                     |    5     | [Fandom](https://static.wikia.nocookie.net/cyberpunk/images/b/bc/CP77_Personnage_Adam_Smasher.png/revision/latest?cb=20241017084020&path-prefix=fr), correspondance à confirmer                                                                                                                                    | À vérifier                                       | À vérifier                                                                                  | Conversion WebP; détourage et autres modifications à vérifier                |
| `assets/images/scene_05/malorian-pose-initiale.webp` et `malorian-rotation-01.webp` à `malorian-rotation-04.webp`     |    5     | Vidéo d'origine à identifier; modèle de référence : [Sketchfab](https://sketchfab.com/3d-models/malorian-arms-3516-63270b9e7bd143118fc4800471506ba3), utilisation à confirmer                                                                                                                                      | À vérifier; modèle de référence : Damascus Flash | À vérifier; modèle de référence : [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) | Images extraites d'une vidéo, agrandies, détourées et assemblées en planches |
| `assets/images/scene_06/Background_04.webp`                                                                           |    6     | [Reddit — Night City](https://www.reddit.com/media?url=https%3A%2F%2Fcf.preview.redd.it%2Fif-you-had-the-chance-to-go-live-in-night-city-for-the-rest-v0-7sqqyopqs4271.jpg%3Fwidth%3D1200%26format%3Dpjpg%26auto%3Dwebp%26s%3D8c7ec78a0f5d1fc66e3097c2d7545ffb18d7bdbf), correspondance à confirmer                | À vérifier                                       | À vérifier                                                                                  | Conversion WebP                                                              |

Les fichiers GLB et les polices conservés dans `assets/` sont des ressources
de référence, pas des médias chargés directement par le site. Les crédits des
polices se trouvent dans `assets/fonts/fonts.md`.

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
| `tests/`                            | Tests automatisés des comportements de sprites                     |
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
