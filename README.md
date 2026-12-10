# SharkOS · portfolio d'Alexandre Letellier

**Site en ligne : [ladyrin.dev](https://ladyrin.dev)**

SharkOS est mon portfolio de développeur, sous la forme d'un faux système d'exploitation de bureau qui tourne dans le navigateur. On y trouve un bureau avec des icônes, des fenêtres déplaçables, un dock, un terminal et un explorateur de fichiers. Les projets, les compétences et le contact sont des fichiers de ce système. Sur téléphone, le site affiche une page simple en défilement vertical.

![Le bureau SharkOS, avec la fenêtre des projets ouverte](docs/screenshot.webp)

## Technologies

- **Vue 3** (Composition API, `<script setup>`) et **TypeScript**
- **Pinia** pour l'état (fenêtres, applications, réglages)
- **vue-i18n** pour le français et l'anglais
- **Vite** pour le développement et le build
- **GitHub Actions** et **GitHub Pages** pour le déploiement

## Architecture

| Élément | Fichier | Rôle |
|---|---|---|
| Système de fichiers virtuel | `src/core/filesystem.ts` | Arborescence de dossiers et de fichiers (`FSDirectory`, `FSHTMLFile`, `FSVueFile`…), avec un explorateur (`FSExplorer`) qui gère les chemins, `ls`, `cd` et `mkdir`. Les pages du portfolio sont des fichiers de cette arborescence. |
| Gestionnaire de fenêtres | `src/core/stores/windows.ts`, `src/components/apps/WindowComponent.vue` | Ouverture, position, taille, ordre d'affichage, réduction et agrandissement des fenêtres. |
| Applications | `src/core/stores/apps.ts`, `src/components/apps/` | Chaque type de fichier est associé à une application : « Firefox » affiche les pages HTML et les composants Vue, « Dolphin » parcourt les dossiers, plus un terminal, les réglages, un démineur et l'écran de bienvenue. |
| Terminal | `src/components/apps/console/ConsoleApp.vue` | Commandes `help`, `clear`, `pwd`, `ls`, `cd`, `mkdir`, `ps` et `kill`, branchées sur le système de fichiers et le gestionnaire de fenêtres. |
| Contenu | `public/content/{fr,en}/`, `src/components/pages/`, `src/locales/` | Pages projets en HTML statique (une version par langue), page À propos en composant Vue, textes traduits. |
| Version mobile | `src/views/MobileView.vue`, `src/core/composables/useIsMobile.ts` | En dessous de 768 px de large, une page en défilement vertical remplace le bureau et réutilise le même contenu. |

## Lancer le projet en local

Prérequis : Node.js 22.12 ou plus récent.

```sh
npm install
npm run dev        # serveur de développement sur http://localhost:5173
npm run build      # vérification des types puis build dans dist/
npm run preview    # sert le build
npm run lint       # ESLint
```

## Déploiement

Chaque push sur `main` lance le workflow `.github/workflows/deploy.yml`, qui construit le site et le publie sur GitHub Pages. Le domaine `ladyrin.dev` est déclaré dans `public/CNAME`.

## Contact

Alexandre Letellier, développeur junior à Montpellier : [ladyrin.dev](https://ladyrin.dev) (onglet Contact) ou [mon CV](https://ladyrin.dev/content/CV.pdf).
