---
name: Selva Brava — Expéditions naturalistes
version: 2.0
direction: "Magazine nature en aplats de couleur : vert forêt, mangue, lichen, carmin"
colors:
  foret: "#123326"        # fond du hero, de la réassurance et du header
  mangue: "#F0A33A"       # chiffres clés, section circuits, ombres pleines, mots en italique sur fond sombre
  lichen: "#DCE3B8"       # section « Au carnet »
  carmin: "#B0302A"       # SEULE couleur des boutons + section méthode — survol #8E2420
  creme: "#FBF5E8"        # cartes et formulaire uniquement
  encre: "#13201A"        # texte, footer
fonts:
  titres: "Libre Caslon Display 400, un mot ou une phrase en italique de couleur"
  texte: "Libre Franklin 400/500/600, 15–17 px"
  etiquettes: "Courier Prime, 12–13 px, capitales (noms latins, légendes, libellés)"
type-scale:
  h1: "46 → 88 px"
  h2: "44 → 100 px"
  chiffre: "44 → 70 px Caslon"
spacing:
  max-width: 1320px
  marge: "20 → 76 px"
  section: "80 → 150 px"
radius: "0, sauf les arches (hero, méthode) qui reprennent la forme du logo"
breakpoints: [1024px, 760px]
---

# Selva Brava — DESIGN.md (rendu B, v2)

## 1. Direction
Un magazine de nature, coloré et vivant. Chaque section est un **aplat de couleur franche** (vert forêt, mangue, lichen, carmin) et la page est portée par les **animaux** : ara, paresseux, rainette, toucan, boa émeraude. Le texte est réduit au minimum, les noms latins font la signature.
Mots-clés : **observer · nommer · couleur · curiosité · rigueur**.

## 2. Ce qui la distingue
- Aucune section blanche : le crème n'existe que dans les cartes et le formulaire.
- Typo serif élégante (Caslon) + machine à écrire (Courier), jamais de capitales condensées.
- Formes : arches (logo), cartes façon tirage photo, ombres **pleines et décalées** (encre ou mangue), jamais floues.

## 3. Interdits (anti « look IA »)
Pas de dégradé, pas de verre dépoli, pas de halo, pas d'ombre floue, pas de bouton pilule, pas de grille de 3 cartes identiques à icône, pas d'emoji, pas de phrase vague.

## 4. Composants
| Composant | Règle |
|---|---|
| Hero | aplat vert, titre Caslon sur 3 lignes (la 3e en italique mangue), mosaïque de 3 photos d'animaux (une en arche) avec étiquette du nom latin |
| Chiffres clés | bande mangue, 4 chiffres Caslon + légende Courier |
| Carte espèce | tirage crème, photo 4:3, nom latin en italique + nom français et lieu en Courier ; colonne du milieu décalée de 40 px |
| Fiche circuit | carte crème sur aplat mangue, ombre pleine encre 12 px, étiquette « N° 01 · Pérou », tableau Durée / Groupe / Effort (4 carrés) / Saison (12 mois), accordéon jour par jour, prix + bouton |
| Méthode | aplat carmin, 3 photos en arche (Observer, Nommer, Transmettre) en escalier |
| Formulaire | carte crème, ombre pleine mangue 14 px, choix du circuit en 2 grandes cases (pleines en vert) |
| Bouton | carmin, texte crème, flèche → qui glisse au survol, angles droits |

## 5. Zoning (tableau du cours)
1. Header vert collant · 2. Hero + baseline + mosaïque + chiffres · (Au carnet : 6 espèces) · 3. Circuit 1 | Circuit 2 · 4. Méthode · 4+1. Garanties + témoignage + formulaire · 5. Footer 4 colonnes.

## 6. Images
Photos réelles (Unsplash, crédits en pied de page) : faune nette et colorée, objets du naturaliste. Toujours un `alt` descriptif.

## 7. Ton
Vouvoiement, précis, presque scientifique mais chaleureux.
