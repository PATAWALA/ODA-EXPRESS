# DESIGN.md — ODA Sources

Règles visuelles du site public et de l'espace de gestion. À respecter pour toute nouvelle page ou section.

## Identité
- **Ton** : sérieux, rassurant, direct. Un partenaire de confiance entre la Chine et l'Afrique, pas une start-up.
- **Principe** : sobre et premium. Peu d'éléments, beaucoup d'air, des preuves réelles (photos, chiffres) plutôt que du décor.

## Couleurs (définies dans `src/app/globals.css`)
- **Navy** `navy-700 #01215B` (marque), `navy-900 #011234` (texte, fonds sombres). Échelle 50 → 950.
- **Express (rouge)** `express-600 #BF0808` : réservé aux actions principales et aux petits accents. Jamais en grand aplat décoratif.
- Neutres : `zinc-50` fond de page, `zinc-200` bordures, `zinc-600` texte secondaire.
- Vert `emerald-600` : uniquement WhatsApp et états « succès ».
- **Interdit** : dégradés décoratifs, halos flous, texte en dégradé.

## Typographie
- Titres de page et de section : **Fraunces** (serif), graisse 500, interlettrage serré (-0.02em).
- Interface, paragraphes, boutons : **Inter**.
- Étiquette de section : 11–12 px, majuscules, interlettrage 0.22em, rouge `express-600`.
- Paragraphes : 16–17 px, interligne 1.65, `zinc-600`. Largeur de ligne max ~65 caractères.

## Formes
- Rayon : **cartes 16 px** (`rounded-2xl`), **boutons 12 px** (`rounded-xl`), pastilles pleines arrondies.
- Bordures fines `zinc-200`. Ombres rares et douces, seulement sur ce qui flotte (menus, pop-ups).
- Pas d'ombre de texte.

## Espacement
- Sections : `py-20` mobile, `py-28` ordinateur. Conteneur max 1200 px, marges 20 px mobile / 32 px ordinateur.

## Boutons
- **Principal** : fond `express-600`, texte blanc, majuscules, 13 px.
- **Secondaire** : contour `navy-900`, fond blanc.
- **WhatsApp** : vert, seulement pour le contact direct.
- Un seul bouton principal par écran.

## Mouvement
- Apparition douce (opacité + 12 px de translation, 400–600 ms). Respecter `prefers-reduced-motion`.
- Pas d'animation infinie décorative.

## Images
- Toujours via `next/image` avec `sizes` adapté. Photos réelles de l'équipe, des camions et des conteneurs.
- Jamais de fichier > 400 Ko dans `public/`. Les originaux lourds restent dans `assets-originals/` (hors dépôt).

## Mobile d'abord
- Cibles tactiles ≥ 44 px. Boutons pleine largeur sur mobile.
- Le contact (WhatsApp / formulaire) est toujours à un geste.

## Pop-ups et captures d'email
- Jamais au chargement. Déclenchés par un comportement réel (lecture ≥ 50 % de la page, ou geste de sortie sur ordinateur).
- Une fois par semaine maximum par visiteur. Toujours une contrepartie claire (la checklist fournisseur).
