# Récapitulatif de réalisation — tmdb-movie-app-react (App Films TMDB)

Date : 15 février 2024

Objectif : Développer une application **React (Vite)** d'exploration de films/séries
branchée sur l'API **TMDB** (The Movie DB)

Dossier de travail : **`tmdb-movie-app`**.

---

## Étape 1 — Réparer la base technique

- Ajout de `react-router-dom` aux dépendances du `package.json`.
- `index.html` : titre, langue FR, et chargement des polices Roboto + Font Awesome.
- Création d'un helper API centralisé `src/api.js` :
  clé TMDB, langue française, et utilitaires (`tmdb()`, score en %, format de date).
- Correction des chemins d'images CSS (`./../img/` → `./assets/`).

## Étape 2 — Composants

- `Header` : vraie barre de navigation (logo film + liens).
- `Footer` : pied de page propre.
- `Film` : carte **dynamique** prenant les données en props (affiche, score en %,
  titre, date) avec image de secours et lien vers la page de détail.

## Étape 3 — Page d'accueil

- Section **Tendances** avec bascule « Aujourd'hui / Cette semaine ».
- Section **Populaires** avec bascule « Populaires / Mieux notés / À venir ».
- **Barre de recherche** fonctionnelle (endpoint `search/movie`) avec bouton « Effacer ».
- Gestion des états de chargement et des erreurs réseau.

## Étape 4 — Page de détail

- Route dynamique avec `useParams`.
- Récupération du film **et de son casting** (appel `credits`) en parallèle.
- Affichage : bannière (image de fond du film), affiche, score, date, durée,
  genres, synopsis, et la liste des acteurs.

## Étape 5 — Navigation par ancres (correctif)

- Le logo et « Populaires » défilent vers les sections de l'accueil.
- Gestion du cas où l'on clique depuis une autre page (retour accueil puis défilement
  via un hash interprété par la page d'accueil).

## Étape 6 — Vraies pages Films et Séries

- Création d'une page **`Listing` réutilisable** branchée sur deux routes :
  `/films` (films) et `/series` (séries TV).
- Bascule « Populaires / Mieux notés » et bouton **« Charger plus »** (pagination).
- Généralisation pour gérer **films ET séries** :
  - `Film` accepte un `type` (movie/tv) et gère les champs propres aux séries
    (`name`, `first_air_date`).
  - Route de détail unifiée `/detail/:type/:idFilm`, avec le bon endpoint TMDB
    selon le type (durée d'épisode pour les séries).
- Header mis à jour : « Films » → `/films`, « Séries » → `/series`,
  « Populaires » reste une ancre vers l'accueil.

---

## Architecture finale

```
tmdb-movie-app/
├── index.html
├── package.json            (react-router-dom ajouté)
└── src/
    ├── main.jsx            (RouterProvider)
    ├── App.jsx            (layout + <Outlet/>)
    ├── api.js             (helper TMDB centralisé)
    ├── style.css / index.css
    ├── routes/
    │   └── root.jsx       (routes : /, /films, /series, /detail/:type/:idFilm)
    ├── pages/
    │   ├── home.jsx       (Tendances + Populaires + recherche)
    │   ├── Listing.jsx    (listing réutilisable films / séries)
    │   ├── detailFilm.jsx (détail movie + tv)
    │   └── 404.jsx        (page d'erreur)
    └── Components/
        ├── Header/        (navigation)
        ├── Footer/
        └── Film/          (carte film/série)
```

## API utilisée

The Movie DB (TMDB) — `https://api.themoviedb.org/3`
Endpoints principaux : `trending/movie/{day|week}`, `movie/{popular|top_rated|upcoming}`,
`tv/{popular|top_rated}`, `search/movie`, `{movie|tv}/{id}` et `{movie|tv}/{id}/credits`.
Images : `https://image.tmdb.org/t/p/`.

## Comment lancer le projet

```bash
cd tmdb-movie-app
npm install
npm run dev
```

(Un `npm install` est nécessaire pour récupérer `react-router-dom` ajouté aux
dépendances.)

## Pistes d'amélioration possibles

- Rendre le menu burger mobile fonctionnel.
- Étendre la recherche aux séries (actuellement films uniquement).
- Mettre en cache les pages déjà chargées entre les onglets.
- Masquer la clé API via une variable d'environnement (`.env`).

*Auteur : Clément Coiffier*
