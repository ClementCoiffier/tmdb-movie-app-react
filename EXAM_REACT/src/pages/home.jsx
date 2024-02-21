import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import Film from "../Components/Film/Film.jsx";
import Header from "../Components/Header/Header.jsx";
import Footer from "../Components/Footer/Footer.jsx";
import { tmdb } from "../api";
import "../style.css";

export default function Home() {
  // Tendances (jour / semaine)
  const [trendingPeriod, setTrendingPeriod] = useState("day");
  const [trending, setTrending] = useState([]);

  // Catégories populaires (populaires / mieux notés / à venir)
  const [category, setCategory] = useState("popular");
  const [popular, setPopular] = useState([]);

  // Recherche
  const [query, setQuery] = useState("");
  const [results, setResults] = useState(null); // null = pas de recherche active

  const [error, setError] = useState(false);

  const location = useLocation();

  // Si on arrive sur l'accueil avec un hash (#title-category) depuis une autre
  // page, on défile vers la section concernée une fois les films chargés.
  useEffect(() => {
    if (location.hash && popular.length > 0) {
      const el = document.getElementById(location.hash.slice(1));
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  }, [location, popular]);

  // Chargement des tendances quand la période change
  useEffect(() => {
    tmdb(`/trending/movie/${trendingPeriod}`)
      .then((data) => setTrending(data.results || []))
      .catch((err) => {
        console.error(err);
        setError(true);
      });
  }, [trendingPeriod]);

  // Chargement de la catégorie populaire quand elle change
  useEffect(() => {
    tmdb(`/movie/${category}`, { page: 1 })
      .then((data) => setPopular(data.results || []))
      .catch((err) => {
        console.error(err);
        setError(true);
      });
  }, [category]);

  function handleSearch(event) {
    event.preventDefault();
    const q = query.trim();
    if (!q) {
      setResults(null);
      return;
    }
    tmdb("/search/movie", { query: q, page: 1 })
      .then((data) => setResults(data.results || []))
      .catch((err) => {
        console.error(err);
        setError(true);
      });
  }

  function clearSearch() {
    setQuery("");
    setResults(null);
  }

  return (
    <>
      <Header />

      <div className="search-container">
        <form
          onSubmit={handleSearch}
          style={{ display: "flex", width: "100%", justifyContent: "center" }}
        >
          <input
            type="text"
            placeholder="Rechercher un film"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button type="submit" aria-label="Rechercher">
            <i className="fas fa-search" aria-hidden="true"></i>
          </button>
        </form>
      </div>

      {error && (
        <div className="wrapper">
          <div className="container">
            <p style={{ color: "#b71713", textAlign: "center", margin: "30px 0" }}>
              Impossible de contacter l'API TMDB. Vérifie ta connexion et réessaie.
            </p>
          </div>
        </div>
      )}

      {results !== null ? (
        // ===== Vue résultats de recherche =====
        <div className="wrapper">
          <div className="container tendances-container">
            <div className="title-filter">
              <h2>Résultats</h2>
              <button onClick={clearSearch}>Effacer</button>
            </div>
            {results.length === 0 ? (
              <p style={{ margin: "30px 0" }}>
                Aucun film trouvé pour « {query} ».
              </p>
            ) : (
              <div className="grid-tendances">
                {results.map((movie) => (
                  <Film key={movie.id} data={movie} />
                ))}
              </div>
            )}
          </div>
        </div>
      ) : (
        // ===== Vue normale : Tendances + Populaires =====
        <>
          <div className="wrapper">
            <div className="container tendances-container">
              <div className="title-filter" id="title-tendances">
                <h2>Tendances</h2>
                <button
                  className={trendingPeriod === "day" ? "active" : ""}
                  onClick={() => setTrendingPeriod("day")}
                >
                  Aujourd'hui
                </button>
                <button
                  className={trendingPeriod === "week" ? "active" : ""}
                  onClick={() => setTrendingPeriod("week")}
                >
                  Cette semaine
                </button>
              </div>

              {trending.length === 0 ? (
                <p style={{ margin: "30px 0" }}>Chargement...</p>
              ) : (
                <div className="grid-tendances">
                  {trending.map((movie) => (
                    <Film key={movie.id} data={movie} />
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="wrapper-pop">
            <div className="container">
              <div className="title-filter" id="title-category">
                <h2>Populaires</h2>
                <button
                  className={category === "popular" ? "active" : ""}
                  onClick={() => setCategory("popular")}
                >
                  Populaires
                </button>
                <button
                  className={category === "top_rated" ? "active" : ""}
                  onClick={() => setCategory("top_rated")}
                >
                  Mieux notés
                </button>
                <button
                  className={category === "upcoming" ? "active" : ""}
                  onClick={() => setCategory("upcoming")}
                >
                  À venir
                </button>
              </div>

              {popular.length === 0 ? (
                <p style={{ margin: "30px 0" }}>Chargement...</p>
              ) : (
                <div className="grid-tendances">
                  {popular.map((movie) => (
                    <Film key={movie.id} data={movie} />
                  ))}
                </div>
              )}
            </div>
          </div>
        </>
      )}

      <Footer />
    </>
  );
}
