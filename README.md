# Rattlebones — Idle Necro RPG

Idle RPG mobile dark-cute : on relève des squelettes, on les fusionne et on les améliore pour combattre automatiquement, même hors ligne.

## Jouer / télécharger
- **En ligne** : activer GitHub Pages (Settings > Pages > Branch `main` / root), le jeu est servi depuis `index.html`.
- **En local** : télécharger le dépôt (Code > Download ZIP), puis lancer un petit serveur dans le dossier : `python3 -m http.server 8000` et ouvrir http://localhost:8000
- **Mobile (APK/IPA)** : voir `mobile/` (Capacitor). Copier `index.html` et `assets/` dans `www/`.

## Structure
- `index.html` : tout le jeu (HTML/JS/CSS, un seul fichier)
- `assets/` : illustrations (sprites, fonds, icônes)
- `mobile/` : packaging Capacitor et checklist stores

Le titre se change dans la constante `TITLE` en haut du script.
Pubs et achats sont simulés (démo), à remplacer avant publication.
