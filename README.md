# tmdb-movie-app-react — Explorateur de films & séries (React + TMDB)

Application **React (Vite)** d'exploration de films et de séries, branchée sur l'API **TMDB** (The Movie DB). On y parcourt les tendances et les contenus populaires, on recherche un film, et on consulte une page de détail complète (synopsis, casting, genres…).

## Fonctionnalités

- **Accueil** : section *Tendances* (jour / semaine), section *Populaires* (populaires / mieux notés / à venir) et **barre de recherche**.
- **Pages Films et Séries** : listing réutilisable (`/films`, `/series`) avec bascule populaires / mieux notés et bouton **« Charger plus »** (pagination).
- **Page de détail** (`/detail/:type/:id`) : bannière, affiche, score en %, date, durée, genres, synopsis et **casting** (récupéré en parallèle).
- **Navigation** via `react-router-dom`, défilement par ancres et page **404**.
- Gestion des états de **chargement** et des **erreurs réseau**.

## Stack technique

- **React 18** + **Vite 5**
- **react-router-dom 6** (routing)
- **API TMDB** (`https://api.themoviedb.org/3`), réponses en français
- **ESLint** pour le lint

## Démarrage

L'application se trouve dans le sous-dossier `tmdb-movie-app/` :

```bash
cd tmdb-movie-app
npm install
npm run dev
```

Vite démarre l'application sur l'URL locale affichée (par défaut http://localhost:5173).

> La clé API TMDB est actuellement codée en dur dans `src/api.js`. Pour un usage public, il est préférable de la déplacer dans une variable d'environnement (`.env`).

## Structure

```
tmdb-movie-app-react/
├── README.md
├── CHANGELOG.md          # détail de la réalisation, étape par étape
└── tmdb-movie-app/           # application Vite
    ├── index.html
    ├── package.json
    └── src/
        ├── main.jsx / App.jsx
        ├── api.js                 # helper TMDB centralisé
        ├── routes/root.jsx        # /, /films, /series, /detail/:type/:id
        ├── pages/                 # home, Listing, detailFilm, 404
        └── Components/            # Header, Footer, Film
```

Le détail complet du développement, étape par étape, est dans [`CHANGELOG.md`](CHANGELOG.md).

---

*Auteur : Clément Coiffier*
