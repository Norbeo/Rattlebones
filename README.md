# Rattlebones — Idle Necro RPG

Idle RPG mobile dark-cute : on relève des squelettes, on les fusionne et on les améliore pour combattre automatiquement, même hors ligne.

## Jouer / télécharger
- **En ligne** : activer GitHub Pages (Settings > Pages > Branch `main` / root), le jeu est servi depuis `index.html`.
- **En local** : télécharger le dépôt (Code > Download ZIP), puis lancer un petit serveur dans le dossier : `python3 -m http.server 8000` et ouvrir http://localhost:8000
- **Mobile (APK/IPA)** : voir `mobile/` (Capacitor). Dans `mobile/` : `npm install`, `npx cap add android`, puis `npm run sync` (copie le jeu dans `www/`).

## Structure
- `index.html` : tout le jeu (HTML/JS/CSS, un seul fichier)
- `fonts.css` : polices intégrées (Lilita One, Nunito, licence OFL)
- `sw.js` : hors connexion ; changer `V` à chaque mise à jour des images
- `tools/musique.js` : code qui a généré la musique (composition originale)
- `assets/` : illustrations (sprites, fonds, icônes)
- `mobile/` : packaging Capacitor et checklist stores

Le titre se change dans la constante `TITLE` en haut du script.
Pubs et achats sont simulés (démo), à remplacer avant publication.

## Hors ligne et notifications
Le jeu calcule les gains hors ligne au retour du joueur (réserve de 2 h, +1 h par niveau du talent Veillée).
Dans l'appli mobile, `@capacitor/local-notifications` prévient le joueur quand la réserve est pleine ou qu'une expédition est terminée.
Après `npx cap sync`, ajouter la permission POST_NOTIFICATIONS sur Android 13+.

## Installer comme une appli (PWA)
Sur https://norbeo.github.io/Rattlebones/ (attention au R majuscule) : Chrome/Android > menu > « Installer l'application », Safari/iPhone > Partager > « Sur l'écran d'accueil ». L'icône est celle du jeu (`icons/`) et le jeu fonctionne ensuite hors connexion (`sw.js`).

## Contenu (v3.2)
5 mondes, 12 monstres, 10 boss, 6 unités, 22 familiers, 6 costumes, 3 modes de jeu, quêtes et événements quotidiens.
Sauvegardes : les listes (créatures, costumes, unités) se complètent toujours à la fin, jamais au milieu.
