import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import Header from "../Components/Header/Header.jsx";
import Footer from "../Components/Footer/Footer.jsx";
import { tmdb, IMG, IMG_BACKDROP, toPercent, formatDate } from "../api";
import placeholder from "../assets/thumbnail.png";
import "../style.css";

export default function DetailFilm() {
  // type = "movie" ou "tv" (les deux endpoints TMDB ont la même forme générale)
  const { type = "movie", idFilm } = useParams();
  const [movie, setMovie] = useState(null);
  const [cast, setCast] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    setLoading(true);
    setError(false);
    Promise.all([
      tmdb(`/${type}/${idFilm}`),
      tmdb(`/${type}/${idFilm}/credits`),
    ])
      .then(([movieData, creditsData]) => {
        setMovie(movieData);
        setCast((creditsData.cast || []).slice(0, 8));
      })
      .catch((err) => {
        console.error(err);
        setError(true);
      })
      .finally(() => setLoading(false));
  }, [type, idFilm]);

  if (loading) {
    return (
      <>
        <Header />
        <p style={{ textAlign: "center", padding: "80px 20px" }}>Chargement...</p>
        <Footer />
      </>
    );
  }

  if (error || !movie) {
    return (
      <>
        <Header />
        <div style={{ textAlign: "center", padding: "80px 20px" }}>
          <p>Film introuvable.</p>
          <Link to="/">← Retour à l'accueil</Link>
        </div>
        <Footer />
      </>
    );
  }

  // Champs communs movie/tv (les séries utilisent name / first_air_date / episode_run_time)
  const movieTitle = movie.title || movie.name;
  const releaseDate = movie.release_date || movie.first_air_date;
  const rawRuntime =
    movie.runtime ||
    (movie.episode_run_time && movie.episode_run_time[0]) ||
    0;

  const score = toPercent(movie.vote_average);
  const poster = movie.poster_path ? IMG + movie.poster_path : placeholder;
  const backdrop = movie.backdrop_path
    ? `linear-gradient(rgba(3,37,65,0.6), rgba(3,37,65,0.85)), url(${IMG_BACKDROP}${movie.backdrop_path})`
    : "#032541";
  const genres = (movie.genres || []).map((g) => g.name).join(", ");
  const runtime = rawRuntime
    ? `${Math.floor(rawRuntime / 60)}h${String(rawRuntime % 60).padStart(2, "0")}`
    : "";

  const meta = [formatDate(releaseDate), runtime, genres]
    .filter(Boolean)
    .join("  ·  ");

  return (
    <>
      <Header />

      <div className="focus-container">
        <div
          className="banner"
          style={{ backgroundImage: backdrop, backgroundSize: "cover" }}
        >
          <div className="content">
            <div className="left">
              <img
                src={poster}
                alt={movieTitle}
                style={{ width: "100%", borderRadius: "8px" }}
                onError={(e) => {
                  e.currentTarget.src = placeholder;
                }}
              />
            </div>

            <div className="right">
              <div className="top">
                <div className="score">{score}%</div>
                <h1>{movieTitle}</h1>
              </div>

              {meta && <p style={{ marginBottom: "20px" }}>{meta}</p>}

              {movie.tagline && (
                <p style={{ fontStyle: "italic", marginBottom: "20px" }}>
                  {movie.tagline}
                </p>
              )}

              <div className="synopsis">
                <h2>Synopsis</h2>
                <p>{movie.overview || "Pas de synopsis disponible."}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="casting">
          <h2>Casting</h2>
          {cast.length === 0 ? (
            <p>Aucun acteur référencé.</p>
          ) : (
            <div className="actors">
              {cast.map((actor) => (
                <div className="actor" key={actor.id}>
                  <img
                    src={actor.profile_path ? IMG + actor.profile_path : placeholder}
                    alt={actor.name}
                    style={{ width: "150px", borderRadius: "8px" }}
                    onError={(e) => {
                      e.currentTarget.src = placeholder;
                    }}
                  />
                  <h4>{actor.name}</h4>
                  <span>{actor.character}</span>
                </div>
              ))}
            </div>
          )}

          <p style={{ marginTop: "30px" }}>
            <Link to="/">← Retour à l'accueil</Link>
          </p>
        </div>
      </div>

      <Footer />
    </>
  );
}
