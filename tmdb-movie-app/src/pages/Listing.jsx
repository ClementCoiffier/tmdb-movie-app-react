import { useEffect, useState } from "react";
import Film from "../Components/Film/Film.jsx";
import Header from "../Components/Header/Header.jsx";
import Footer from "../Components/Footer/Footer.jsx";
import { tmdb } from "../api";
import "../style.css";

// Page de listing réutilisable : type = "movie" (Films) ou "tv" (Séries)
export default function Listing({ type }) {
  const [category, setCategory] = useState("popular");
  const [items, setItems] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [error, setError] = useState(false);

  const title = type === "movie" ? "Films" : "Séries";

  useEffect(() => {
    tmdb(`/${type}/${category}`, { page })
      .then((data) => {
        setItems((prev) =>
          page === 1 ? data.results || [] : [...prev, ...(data.results || [])]
        );
        setTotalPages(data.total_pages || 1);
      })
      .catch((err) => {
        console.error(err);
        setError(true);
      });
  }, [type, category, page]);

  function changeCategory(newCategory) {
    if (newCategory === category) return;
    setItems([]);
    setPage(1);
    setCategory(newCategory);
  }

  return (
    <>
      <Header />

      <div className="wrapper">
        <div className="container tendances-container">
          <div className="title-filter">
            <h2>{title}</h2>
            <button
              className={category === "popular" ? "active" : ""}
              onClick={() => changeCategory("popular")}
            >
              Populaires
            </button>
            <button
              className={category === "top_rated" ? "active" : ""}
              onClick={() => changeCategory("top_rated")}
            >
              Mieux notés
            </button>
          </div>

          {error && (
            <p style={{ color: "#b71713", margin: "30px 0" }}>
              Impossible de contacter l'API TMDB. Vérifie ta connexion et réessaie.
            </p>
          )}

          {items.length === 0 ? (
            <p style={{ margin: "30px 0" }}>Chargement...</p>
          ) : (
            <div className="grid-tendances">
              {items.map((item) => (
                <Film key={item.id} data={item} type={type} />
              ))}
            </div>
          )}

          {items.length > 0 && page < totalPages && (
            <div style={{ textAlign: "center", margin: "20px 0 50px" }}>
              <button
                onClick={() => setPage((p) => p + 1)}
                style={{
                  padding: "12px 28px",
                  fontSize: "16px",
                  color: "#fff",
                  backgroundColor: "#032541",
                  border: "2px solid #032541",
                  borderRadius: "5px",
                  cursor: "pointer",
                }}
              >
                Charger plus
              </button>
            </div>
          )}
        </div>
      </div>

      <Footer />
    </>
  );
}
