# Cahier de charges : Cyberpunk — Les néons de demain

**Équipe** : Xavier Martineau, Jonathan Crevier

**Thème** : Fiction cyberpunk originale : une ville futuriste dominée par les technologies, où la surveillance et les inégalités menacent la liberté de ses habitants.

**Storyboard Figma** : https://www.figma.com/design/PjgsYodgmZf3xYgz22xlmY/recit-defiant_xavier_jonathan?node-id=2-280&t=rB314cMJpWZzk5Og-1

## 1. Le concept

On écoute une histoire fictive de Johnny Silverhand au dessus de son cadavre. Il arrive sur les lieux puis repart dans sa voiture à la fin.

## 2. Le storyboard

[https://www.figma.com/design/PjgsYodgmZf3xYgz22xlmY/recit-defiant_xavier_jonathan?node-id=2-280&t=rB314cMJpWZzk5Og-1](https://www.figma.com/design/PjgsYodgmZf3xYgz22xlmY/recit-defiant_xavier_jonathan?node-id=2-280&t=rB314cMJpWZzk5Og-1)

et 2 ou 3 phrases sur le déroulement général : comment le récit commence, où est le point culminant, comment il se termine.

## 3. Les chapitres

6 à 8 chapitres, environ 100 à 250 mots chacun. Au plus 1 animation signature par chapitre, et au plus 2 sections épinglées dans tout le récit.
- ### 1 
  - Titre : Laisse moi te raconter une histoire : | Ce que le chapitre raconte : Arriver de johnny au dessus de son cadavre, il se penche pour le regarder puis commencer à raconter une histoire fictive de sa vie. | Animation signature : Zoom dans ses yeux | Technique : | Médias : | Responsable : 

- ### 2 
  - Titre : Le band : | Ce que le chapitre raconte : Johnny raconte comment il a commencer à jouer de la guitare et comment il a intégrer le band dans lequel il jouait. | Animation signature : Johnny qui joue de la guitare | Technique : | Médias : | Responsable : 
  
- ### 3 
  - Titre : Alt : | Ce que le chapitre raconte : Johnny poursuit son histoire avec la rencontre de son ex : Alt. | Animation signature : | Technique : | Médias : | Responsable : 
>>>>>>> 454d4c0 (modification)

- ### 4 
  - Titre : La sédition : | Ce que le chapitre raconte : Johnny poursuit son histoire avec son implication dans les groupes séditieux. | Animation signature : | Technique : | Médias : | Responsable : 
>>>>>>> 6f4bdb4 (modification)

- ### 5 
  - Titre : La mort des deux : | Ce que le chapitre raconte : Johnny poursuit son histoire avec la mort du dirigeant d'une corporation, mais aussi de la tienne. | Animation signature : | Technique : | Médias : | Responsable : 

- ### 6 
<<<<<<< HEAD
  - Voila mon histoire : | Ce que le chapitre raconte : La fin de l'histoire à Johnny qui retourne dans sa voiture et quitte les lieux. | Animation signature : Voiture qui quitte les lieux| Technique : | Médias : | Responsable : 
>>>>>>> 64ed0ac (modification histoire -7)
=======
  - Titre : Voila mon histoire : | Ce que le chapitre raconte : La fin de l'histoire à Johnny qui retourne dans sa voiture et quitte les lieux. | Animation signature : Voiture qui quitte les lieux| Technique : | Médias : | Responsable : 
>>>>>>> 6f4bdb4 (modification)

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
