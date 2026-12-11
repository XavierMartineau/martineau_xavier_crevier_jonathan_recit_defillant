# Xavier

## Inspirations

### 1. Firewatch

- **Lien :** https://www.firewatchgame.com/
- **Ce qu’on en retient :** Une page d’accueil animée peut installer une ambiance et donner envie d’entrer dans un récit dès les premiers instants.
- **Comment on l’adaptera à notre histoire :** On créera une scène d’ouverture originale avec les lieux, les personnages ou les éléments visuels propres à notre récit. L’animation servira à présenter son univers et son ton, sans reprendre les images, les textes ni le design de Firewatch.

### 2. Animations au défilement

- **Lien :** https://codepen.io/isladjan/pen/abdyPBw
- **Ce qu’on en retient :** De petits effets déclenchés par le défilement peuvent accompagner la lecture et rendre la progression dans la page plus vivante, dans les deux sens.
- **Comment on l’adaptera à notre histoire :** On utilisera des transitions discrètes sur nos propres textes et médias pour souligner les changements de chapitre ou certains moments importants. Les effets resteront au service du récit et seront conçus pour notre contenu, sans reprendre ceux de la référence à l’identique.

### 3. Cartes empilées

- **Lien :** https://scroll-driven-animations.style/demos/stacking-cards/css/
- **Ce qu’on en retient :** Le défilement peut révéler des cartes successives et donner une impression de progression, comme si chaque étape dévoilait une nouvelle partie du récit.
- **Comment on l’adaptera à notre histoire :** Si le contenu s’y prête, on présentera dans des cartes originales des moments, des informations ou des points de vue liés à notre histoire. Elles apparaîtront ou s’effaceront au fil du défilement, sans reprendre le contenu ni le design de la démonstration.

### 4. Récit WebGL guidé par le défilement

- **Lien :** https://www.webgpu.com/showcase/the-spark-a-scroll-driven-webgl-story/
- **Ce qu’on en retient :** Le défilement peut guider une séquence visuelle immersive en faisant évoluer une scène 3D au rythme du récit.
- **Comment on l’adaptera à notre histoire :** On pourrait faire évoluer une scène originale au fil du défilement, par exemple en révélant progressivement ses quartiers ou les effets de la surveillance numérique. La scène et son style visuel seront créés pour notre univers, sans reprendre les images ni le design de la référence.

### 5. Bloc 04 question

- **Qu'est-ce que j'ai accompli depuis le dernier bloc? (Vous pouvez faire référence à vos commits.)** J'ai ajouté un texte alternatif (`alt`) à toutes les images du site, y compris chaque image de l'animation de Johnny au chapitre 1. J'ai aussi converti les images en WebP et compressé la vidéo d'introduction, ce qui a fait passer le projet d'environ 252 Mo à 188 Mo, et ajouté le chargement différé des images. Mes commits sont regroupés sous « Optimisation du poids : … » et je les ai fusionnés dans `main` à partir de ma branche `xav`.
- **Quelle a été ma principale difficulté et comment je l'ai surmontée?** La principale difficulté a été de gérer Git et GitHub avec deux branches (`xav` et `jo`) : garder les historiques propres, faire les fusions dans `main` et éviter les conflits. Je l'ai surmontée en fusionnant souvent avec `main` et en vérifiant à chaque fois que les fichiers étaient identiques entre les branches.
- **Qu'est-ce que j'ai appris que je ne savais pas avant?** J'ai appris que le format WebP réduit beaucoup le poids des images sans perte visible, que chaque image d'une animation doit avoir son propre `alt`, et qu'un commit de fusion (`--no-ff`) rend le travail de chaque branche visible dans l'historique. J'ai aussi appris à automatiser une partie de la synchronisation avec GitHub Actions.
- **Quelle est ma prochaine étape concrète?** Vérifier que tout fonctionne sur la version publiée, finaliser ma partie du récit et commenter le code pour que tout soit clair et concis.
- **Si j'ai utilisé l'IA comme source pour un média : qu'est-ce que j'ai préparé moi-même, et qu'est-ce que ça m'a appris?** Je n'ai pas utilisé l'IA pour créer mes images, vidéos ou autres médias.

---

### QA croisée (QA que j'ai fait du récit d'une autre équipe)

- Dépôt testé (Dépot GitHub du récit de l'autre équipe) :https://github.com/t1ctac19/recit-defilant-lucas-yasser
- Récit testé (Site web live du récit de l'autre équipe) : https://t1ctac19.github.io/recit-defilant-lucas-yasser/
- Mon rapport de tests croisés : [(le lien de l'issue « Rapport de tests : Xavier Martineau »)](https://github.com/t1ctac19/recit-defilant-lucas-yasser/issues/63?classId=f3a480ff-8bfb-44d3-9785-1b4c7f366701&assignmentId=e7cc399e-0fa7-4e98-b35f-7ae94ebaf96f&submissionId=5866bb48-0104-abd8-8e01-cb0470ca75dc)
