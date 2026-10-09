# Cahier de charges : Cyberpunk — Les néons de demain

**Équipe** : Xavier Martineau, Jonathan Crevier

**Thème** : Fiction cyberpunk originale : une ville futuriste dominée par les technologies, où la surveillance et les inégalités menacent la liberté de ses habitants.

**Storyboard Figma** : https://www.figma.com/design/PjgsYodgmZf3xYgz22xlmY/recit-defiant_xavier_jonathan?node-id=2-280&t=rB314cMJpWZzk5Og-1

## 1. Le concept

Dans la mégapole fictive de Néo-Aube, les services essentiels sont attribués selon la cote numérique de chaque habitant. Lina, une coursière qui transporte des données entre les quartiers, découvre un fichier capable de révéler comment cette cote est manipulée. Le visiteur suit son parcours et découvre les choix difficiles auxquels elle fait face : protéger sa propre place dans la ville ou risquer de rendre le système visible à tous. Ce récit interactif explore la surveillance, les inégalités et l'entraide, dans un univers et avec des personnages créés pour notre projet.

**En une phrase** : À Néo-Aube, une coursière découvre les secrets derrière la cote numérique qui décide de la vie des habitants et doit choisir si elle les révélera.

## 2. Le storyboard

[https://www.figma.com/design/PjgsYodgmZf3xYgz22xlmY/recit-defiant_xavier_jonathan?node-id=2-280&t=rB314cMJpWZzk5Og-1](https://www.figma.com/design/PjgsYodgmZf3xYgz22xlmY/recit-defiant_xavier_jonathan?node-id=2-280&t=rB314cMJpWZzk5Og-1)

et 2 ou 3 phrases sur le déroulement général : comment le récit commence, où est le point culminant, comment il se termine.]

## 3. Les chapitres

6 à 8 chapitres, environ 100 à 250 mots chacun. Au plus 1 animation signature par chapitre, et au plus 2 sections épinglées dans tout le récit.

| #   | Titre                    | Ce que le chapitre raconte                  | Animation signature                      | Technique           | Médias                          | Responsable |
| --- | ------------------------ | ------------------------------------------- | ---------------------------------------- | ------------------- | ------------------------------- | ----------- |
| 1   | [Ex. La forêt s'éveille] | [Ex. On découvre le lieu, au lever du jour] | [Ex. Parallaxe des arbres au défilement] | [CSS au défilement] | [Ex. Image en calques, 3 plans] | [Prénom]    |
| 2   |                          |                                             |                                          |                     |                                 |             |
| 3   |                          |                                             |                                          |                     |                                 |             |
| 4   |                          |                                             |                                          |                     |                                 |             |
| 5   |                          |                                             |                                          |                     |                                 |             |
| 6   |                          |                                             |                                          |                     |                                 |             |
| 7   |                          |                                             |                                          |                     |                                 |             |
| 8   |                          |                                             |                                          |                     |                                 |             |

Vérification : chaque technique (CSS au défilement, GSAP + ScrollTrigger, IntersectionObserver) apparaît au moins une fois.

## 4. La matrice de responsabilités

| Élément                                                           | Responsable          | Ce que ça comprend               |
| ----------------------------------------------------------------- | -------------------- | -------------------------------- |
| Chapitres [numéros]                                               | [Prénom]             | Contenu, intégration, animations |
| Chapitres [numéros]                                               | [Prénom]             | Contenu, intégration, animations |
| Média animable 1 : [format]                                       | [Prénom]             | Préparation et intégration       |
| Média animable 2 : [format]                                       | [Prénom]             | Préparation et intégration       |
| Composant Vue : [navigateur de chapitres ou barre de progression] | [Prénom]             |                                  |
| _Fetch_ externe et dataviz                                        | [Prénom]             |                                  |
| Chargement des chapitres (JSON)                                   | [Prénom]             |                                  |
| Structure commune (HTML, CSS de base, mise en page)               | [Ensemble ou Prénom] |                                  |

## 5. Le modèle de données

Un exemple d'objet chapitre, tel qu'il sera dans votre fichier JSON :

```json
{
  "id": 1,
  "titre": "La forêt s'éveille",
  "texte": "...",
  "medias": [
    { "type": "image", "src": "assets/images/foret-fond.webp", "alt": "..." }
  ]
}
```

[Ajoutez ou retirez des propriétés selon vos besoins, et expliquez en 1 ou 2 phrases vos choix.]

## 6. La dataviz

L'API sera choisie au cours du mer. 11 nov. Pour l'instant, décrivez l'idée.

- **Chapitre** : [numéro]
- **Genre de données souhaitées** : [ex. la température heure par heure dans une ville]
- **Ce qu'elles racontent dans le récit** : [1 ou 2 phrases]
- **Pistes d'API, si vous en avez trouvé** : [facultatif]

## 7. L'inventaire des médias

| Média | Chapitre | Source (produit, banque, IA) | Format | Responsable |
| ----- | -------- | ---------------------------- | ------ | ----------- |
|       |          |                              |        |             |

Médias animables choisis :

- [Prénom] : [image en calques / spritesheet / SVG préparé pour GSAP], pour le chapitre [numéro]
- [Prénom] : [image en calques / spritesheet / SVG préparé pour GSAP], pour le chapitre [numéro]

## 8. Les choix technologiques

[Pour chaque outil, 1 ou 2 phrases : pourquoi lui, pour ce projet.]

- **GSAP + ScrollTrigger** : [...]
- **Vue.js (CDN)** : [...]
- **Hébergement** : [...]
- **Autres** (Anime.js, Chart.js, etc., s'il y a lieu) : [...]

## 9. Le calendrier de l'équipe (jusqu'au prototype du 13 nov.)

| Semaine | [Prénom] | [Prénom] |
| ------- | -------- | -------- |
| 23 oct. |          |          |
| 28 oct. |          |          |
| 4 nov.  |          |          |
| 11 nov. |          |          |

## 10. Les risques et le plan B

[2 ou 3 risques, et ce que vous couperez ou simplifierez si le temps manque. Ex. « Si la spritesheet prend trop de temps, on réduit à 8 images. »]
