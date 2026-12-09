# Cahier des charges : Cyberpunk — Les néons de demain

**Équipe** : Xavier Martineau, Jonathan Crevier

**Thème** : Fiction cyberpunk originale : une ville futuriste dominée par les technologies, où la surveillance et les inégalités menacent la liberté de ses habitants.

**Storyboard Figma** : https://www.figma.com/design/PjgsYodgmZf3xYgz22xlmY/recit-defiant_xavier_jonathan?node-id=2-280&t=rB314cMJpWZzk5Og-1

---

## 1. Le concept

Le récit s’ouvre sur Johnny Silverhand se tenant au-dessus de son propre cadavre. Il contemple la scène avant de s'accroupir, se pencher et entamer un monologue rétrospectif — une histoire fictive retraçant les moments charnières de sa vie rebelle. L'histoire se conclut lorsqu'il se relève, retourne à sa voiture et quitte les lieux sous les néons de la ville.

---

## 2. Le storyboard

https://www.figma.com/design/PjgsYodgmZf3xYgz22xlmY/recit-defiant_xavier_jonathan?node-id=2-280&t=rB314cMJpWZzk5Og-1

- **Début** : Arrivée nocturne de Johnny face à sa dépouille, amorçant le retour en arrière narratif.
- **Point culminant** : La confrontation directe contre la corporation et le dirigeant (Chapitres 5 et 6), menant à la destruction mutuelle et à la mort de l'antagoniste comme du corps de Johnny.
- **Fin** : Retour au présent, Johnny regagne sa voiture et s'éloigne dans la nuit, bouclant la boucle de la narration.

---

## 3. Les chapitres

### Chapitre 0

- **Titre** : Avant le premier souvenir
- **Ce que le chapitre raconte** : Ouverture à Night City ; Johnny commence son récit au-dessus de son propre corps.
- **Animation signature** : Vidéo d'ouverture en boucle avec les textes qui apparaissent au défilement.
- **Technique** : Vidéo de fond muette avec affiche de secours ; mise en pause hors écran lorsque ScrollTrigger est disponible.
- **Médias** :
  - Vidéo MP4 : `assets/video/scene_0/Intro-acceuil-v2.mp4`
  - Vidéo WebM : `assets/video/scene_0/Intro-acceuil-v2.webm`
  - Affiche de secours : `assets/images/scene_00/menu_principal/frame_000006.webp`
- **Responsable** : Xavier Martineau

### Chapitre 1

- **Titre** : Laisse-moi te raconter une histoire
- **Ce que le chapitre raconte** : Arrivée de Johnny au-dessus de son cadavre, il se penche pour le regarder puis commence à raconter une histoire fictive de sa vie.
- **Animation signature** : Zoom dans les yeux de Johnny Silverhand
- **Technique** : Scène assemblée à partir des données JSON ; images de Johnny révélées par une timeline CSS liée au défilement. Le texte reste lisible sans animation et en mode mouvement réduit.
- **Médias** :
  - Décor : `assets/images/scene_01/Fond.webp`
  - Séquence de Johnny : 46 images WebP du dossier `assets/images/scene_01/johny-silver glass/` (préfixe `frame_`, suffixe `_delay-0.07s`).
- **Responsable** : Xavier Martineau

### Chapitre 2

- **Titre** : Le band
- **Ce que le chapitre raconte** : Guitare de Johnny en vue, il raconte comment il a commencé à jouer et comment il a intégré son premier groupe de musique.
- **Animation signature** : Rotation 360 de la guitare en 3D à la fin du texte
- **Technique** : Trois scènes générées depuis le JSON ; les timelines CSS affichent les souvenirs successivement. GSAP et ScrollTrigger ajoutent un léger déplacement des décors.
- **Médias** :
  - Décors de concert et d'instruments : `assets/images/scene_02/Background_06.webp` et `assets/images/scene_02/Background_08.webp`
  - Portraits de Johnny et d'Alt : `assets/images/images_communes/Personnage_01.webp` et `assets/images/images_communes/Personnage_06.webp`
- **Responsable** : Jonathan Crevier

### Chapitre 3

- **Titre** : Alt
- **Ce que le chapitre raconte** : Johnny poursuit son histoire avec la rencontre marquante de son ex : Alt.
- **Animation signature** : Rotation 360 de la boisson favorite de Johnny Silverhand en 3D
- **Technique** : Planches de sprites du verre animées par étapes CSS liées au défilement, puis six souvenirs montés depuis les données JSON. GSAP ajoute un léger effet de parallaxe.
- **Médias** :
  - Décors des souvenirs : `assets/images/scene_03/Afterlife-bar.webp`, `assets/images/scene_03/Atlentis.webp`, `assets/images/scene_03/LizzBar.webp`, `assets/images/scene_03/Background_11.webp`, `assets/images/scene_03/Afterlife_Drink.webp` et `assets/images/scene_03/Afterlife.webp`
  - Portraits de Johnny et d'Alt : `assets/images/images_communes/Personnage_01.webp` et `assets/images/images_communes/Personnage_06.webp`
  - Rotation du verre : `assets/video/scene_03/verre-rotation-01.webp` à `assets/video/scene_03/verre-rotation-05.webp` (cinq planches WebP)
- **Responsable** : Xavier Martineau

### Chapitre 4

- **Titre** : La sédition
- **Ce que le chapitre raconte** : Johnny poursuit son récit en évoquant son implication croissante dans les groupes séditieux et rebelles de la ville.
- **Animation signature** : Rotation 360 de l'arme typique de Johnny Silverhand en 3D
- **Technique** : Trois scènes de souvenirs générées depuis les données JSON ; les animations CSS pilotées par le défilement révèlent les portraits et les dialogues. GSAP ajoute un léger effet de parallaxe.
- **Médias** :
  - Décors : `assets/images/scene_04/Background_02.webp` et `assets/images/scene_05/Cyberpunk_2077_Lieu_Tour_Arasaka.webp`
  - Portraits de Johnny et d'Alt : `assets/images/images_communes/Personnage_01.webp` et `assets/images/images_communes/Personnage_06.webp`
- **Responsable** : Jonathan Crevier

### Chapitre 5

- **Titre** : La guerre
- **Ce que le chapitre raconte** : L'escalade du conflit armé et la guerre ouverte menée contre la corporation par les rebelles.
- **Animation signature** :
- **Technique** : Les scènes, dialogues et planches de sprites du Malorian sont synchronisés avec une timeline CSS de défilement. Les textes restent accessibles sans animation ; aucun rendu 3D temps réel n'est requis.
- **Médias** :
  - Fond de l'introduction : `assets/images/scene_05/Background_07.webp`
  - Images de combat et de la tour : `assets/images/scene_05/Araska-johny.jpg`, `assets/images/scene_05/Johny_fight.webp` et `assets/images/scene_05/Cyberpunk_2077_Lieu_Tour_Arasaka.webp`
  - Portraits de Saburo, Adam Smasher et Johnny : `assets/images/scene_05/Personnage_03.webp`, `assets/images/images_communes/Personnage_02.webp` et `assets/images/images_communes/Personnage_01.webp`
  - Animation du Malorian : `assets/video/scene_05/malorian-rotation-01.webp` à `assets/video/scene_05/malorian-rotation-04.webp` (quatre planches WebP)
- **Responsable** : Xavier Martineau

### Chapitre 6

- **Titre** : Voilà mon histoire
- **Ce que le chapitre raconte** : Fin de l'histoire, Johnny se relève, retourne vers sa voiture et quitte définitivement les lieux sous la pluie.
- **Animation signature** : Voiture qui s'éloigne avec phares traçants / possible rotation 360 de la voiture de Johnny Silverhand en 3D
- **Technique** : Scène unique créée depuis les données JSON ; les dialogues apparaissent successivement avec une timeline CSS liée au défilement. GSAP ajoute un léger déplacement du décor.
- **Médias** :
  - Décor : `assets/images/scene_06/Background_04.webp`
  - Portrait de Johnny : `assets/images/images_communes/Personnage_01.webp`
- **Responsable** : Jonathan Crevier

---

## 4. La matrice de responsabilités

| Élément                                 |         Responsable          | Ce que ça comprend                                                      |
| :-------------------------------------- | :--------------------------: | :---------------------------------------------------------------------- |
| **Chapitres 0,1, 3, 5**                 |            Xavier            | Rédaction du contenu, intégration HTML/CSS et animations associées      |
| **Chapitres 2, 4, 6**                   |           Jonathan           | Rédaction du contenu, intégration HTML/CSS et animations associées      |
| **Média animable 1 (Image en calques)** |            Xavier            | Découpage des calques, retouches et intégration de l'animation GSAP     |
| **Média animable 2 (SVG animé)**        |           Jonathan           | Création/préparation vectorielle du SVG et animation CSS/GSAP           |
| **Composant Vue : Navigation**          | Équipe _(Xavier & Jonathan)_ | Barre de progression et menu de navigation entre chapitres              |
| **Fetch externe et Dataviz**            |            Xavier            | Requête API externe, traitement des données et rendu graphique          |
| **Chargement des chapitres (JSON)**     | Équipe _(Xavier & Jonathan)_ | Création de la structure du JSON et fonction d'importation dynamique    |
| **Structure commune**                   | Équipe _(Xavier & Jonathan)_ | Layout de base, réinitialisation CSS, grille responsive et typographies |

---

## 5. Le modèle de données

Exemple d'objet chapitre dans le fichier JSON :

`{
"id": "chapitre_1",
"numero": 1,
"titre": "Laisse-moi te raconter une histoire",
"responsable": "Xavier",
"texte": [
"Le bitume est froid sous mes genoux. Je regarde cette enveloppe vide, cette carcasse qui a cessé de respirer. Une dernière clope avant que les souvenirs ne remontent à la surface..."
],
"medias": [
{
"type": "image",
"src": "assets/images/scene_01/Fond.webp",
"alt": "Fond de la scène 1"
},
{
"type": "image",
"src": "assets/images/scene_01/johny-silver glass/",
"alt": "Johnny au-dessus de son cadavre"
}
]
}

---

## 6. Exigences techniques et accessibilité

### Organisation du contenu

- Les textes, titres, identifiants et chemins des médias sont centralisés dans
  `data/data.json` afin de séparer le contenu narratif de sa présentation.
- Le numéro de chaque chapitre doit correspondre au module chargé par
  `js/main.js`. Chaque module de `js/chapitre/` construit le contenu de sa scène.
- Les feuilles CSS communes définissent les styles partagés ; les règles
  spécifiques à une scène restent dans `css/chapitres/`.
- Le JSON doit rester valide : les commentaires sont placés dans les fichiers
  de code ou la documentation, jamais directement dans `data/data.json`.

### Défilement et animations

- Les scènes doivent rester compréhensibles lorsque les animations sont
  désactivées ou que les bibliothèques externes ne sont pas disponibles.
- Les animations liées au défilement utilisent les timelines CSS lorsqu'elles
  sont prises en charge. GSAP et ScrollTrigger apportent des effets
  complémentaires, sans être nécessaires à la lecture du récit.
- La préférence système `prefers-reduced-motion` doit être respectée : le
  défilement narratif animé est désactivé et les contenus restent visibles.
- Les vidéos de fond doivent pouvoir être mises en pause hors écran. Les images
  sont chargées de façon différée lorsque cela est possible.

### Navigation et accessibilité

- La navigation doit donner accès à chacun des sept chapitres, indiquer le
  chapitre actif et présenter la progression générale dans le récit.
- Les commandes doivent être utilisables au clavier ; le menu mobile annonce
  son état ouvert ou fermé avec les attributs ARIA appropriés.
- Un lien d'évitement permet d'atteindre directement le récit. Les images
  porteuses d'information fournissent un texte alternatif.
- La mise en page doit s'adapter aux petits écrans et tenir compte de la hauteur
  de la navigation fixe afin que les scènes et les dialogues restent lisibles.
