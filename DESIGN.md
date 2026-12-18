---
name: Selva Brava — Expéditions naturalistes
version: 1.0
colors:
  encre: "#1B231E"        # texte, section Méthode, footer
  mousse: "#4E5B3A"       # canopée du logo, mois de saison, fonds d'image
  lichen: "#B9BFA4"       # ombre décalée du formulaire, bande adhésive des fiches
  carmin: "#9E2B25"       # SEULE couleur d'action (boutons, mot en italique) — survol #7F1F1A
  ocre-collpa: "#C07F3B"  # accents sur fond sombre, soulignement des liens
  papier: "#F4F0E6"       # fond principal
  papier-2: "#EAE4D4"     # section réassurance
  filet: "#CFC7B2"        # filets fins, bordures de fiches
fonts:
  titres: "Libre Caslon Display 400 — italique carmin pour le mot fort"
  texte: "Libre Franklin 400/500, 15–19 px, interlignage 1.65"
  etiquettes: "Courier Prime, 12–13 px, capitales, espacement 0.06em (étiquettes d'herbier)"
type-scale:
  h1: "52 → 118 px"
  h2: "40 → 84 px"
  h3: "30 → 44 px"
  chiffre: "40 → 60 px Caslon"
spacing:
  max-width: 1300px
  marge: "20 → 76 px"
  section: "80 → 160 px"
radius: "0 partout, sauf l'arche du hero (forme du logo)"
breakpoints: [1024px, 760px]
---

# Selva Brava — DESIGN.md (rendu B)

## 1. Concept : le carnet du naturaliste
Le site emprunte les codes d'une **planche d'herbier** et d'un **carnet de terrain** : papier ivoire, étiquettes tapées à la machine (Courier), figures numérotées (« Fig. 1 »), fiches « Spécimen n° 01 », noms latins en italique, calendrier des saisons. Il donne une impression de savoir et de rigueur scientifique, ce qui rassure un public CSP+ exigeant.
Mots-clés : **observer · nommer · rigueur · patience · respect**.

## 2. Ce qu'on s'interdit (marqueurs d'une interface générée par IA)
- Dégradés violet/bleu, glassmorphism, halos, ombres floues : **interdits**. La seule ombre est **pleine et décalée** (10 px, lichen), comme une feuille posée sur une autre.
- Coins arrondis et boutons pilule : interdits. **Une seule courbe** dans tout le site, l'arche du hero, qui reprend la forme du logo.
- Grille de 3 cartes identiques à icônes : interdite. La méthode est une liste numérotée en chiffres romains.
- Emojis et icônes génériques : interdits. Les pictogrammes sont typographiques (■□, →, +).
- Textes vagues : interdits. Toujours un fait (36 m, 610 espèces, collpa Chuncho, 8 voyageurs).
- Symétrie parfaite : la 2e fiche circuit est décalée de 120 px vers le bas.

## 3. Couleurs
Une seule couleur d'action : le **carmin** (pigment de la cochenille, utilisé dans les herbiers anciens). L'ocre n'apparaît que sur fond encre. Le mousse est réservé aux données (mois favorables).
Contrastes : encre/papier 15,2:1 · papier/carmin 6,9:1 · papier/encre 15,2:1.

## 4. Typographie
- **Libre Caslon Display** pour les titres et les chiffres, avec un mot en *italique carmin* par titre.
- **Libre Franklin** pour le texte et les boutons.
- **Courier Prime** pour toutes les étiquettes (sur-titres, légendes de figure, en-têtes de tableau).

## 5. Composants
| Composant | Règle |
|---|---|
| Bouton principal | fond carmin, texte papier 15 px, 17 × 26 px, angles droits, flèche → qui glisse au survol |
| Bouton secondaire | contour encre 1 px, devient plein encre au survol |
| Lien | souligné ocre 2 px, décalé de 6 px |
| Étiquette | Courier 12–13 px capitales, gris #5D625A |
| Fiche circuit (« spécimen ») | fond #FBF8F1, filet 1 px, bande adhésive lichen en haut à gauche, photo 5:4, tableau Durée / Groupe / Effort / Saison, noms latins, accordéon « déroulé jour par jour », prix Caslon 46 px + bouton |
| Effort | 4 carrés de 10 px, pleins en carmin |
| Saison | 12 cases J F M A M J J A S O N D, mois favorables en mousse |
| Accordéon | `<details>`, signe + carmin qui pivote en × |
| Choix de circuit | deux grandes cases à cocher en contour, pleines en encre une fois choisies |
| Champ | filet inférieur 1 px, 2 px carmin au focus ou en erreur |

## 6. Zoning de la page d'accueil (tableau du cours)
1. Header / navbar collant (menu « Menu / Fermer » en Courier sur mobile)
2. Hero : titre + baseline + photo en arche + 4 chiffres clés
3. Circuit 1 | Circuit 2 (fiches spécimen côte à côte)
4. ADN : « On ne visite pas la forêt. On apprend à la lire. » (Observer, Nommer, Transmettre)
4+1. Réassurance (4 garanties) + témoignage + formulaire « Parler à un naturaliste »
5. Footer en 4 colonnes

## 7. Images
Photos réelles (Unsplash, crédits en pied de page). Sous-bois sombres, faune nette sur fond flou, objets du naturaliste (jumelles, guide). Légère désaturation. Toujours un `alt` descriptif. Dossier `img/`.

## 8. Ton
Vouvoiement, précis, presque scientifique mais chaleureux. On nomme les lieux et les espèces. On rassure par la méthode (naturaliste diplômé, téléphone satellite, APST), jamais par « inoubliable » ou « unique ».

## 9. Parcours de conversion
Hero (« Choisir mon expédition ») → comparaison des deux fiches spécimen → méthode (preuve d'expertise) → garanties + témoignage → formulaire. Chaque bouton « Recevoir le programme » pré-sélectionne le bon circuit. Le formulaire vérifie le nom et l'e-mail avant d'afficher la confirmation.

## 10. Accessibilité
Lien d'évitement, focus visible carmin, menu fermable avec Échap, `aria-expanded` sur le burger, libellés sur tous les champs, `prefers-reduced-motion` respecté.
