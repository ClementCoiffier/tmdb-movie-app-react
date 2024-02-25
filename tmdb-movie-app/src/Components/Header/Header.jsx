import { Link, useNavigate, useLocation } from "react-router-dom";
import "./Header.css";

function Header() {
  const navigate = useNavigate();
  const location = useLocation();

  // Logo + "Populaires" : défilement vers une section de l'accueil.
  // Si on n'est pas sur l'accueil, on y retourne d'abord (via un hash).
  function goToSection(event, sectionId) {
    event.preventDefault();

    if (location.pathname !== "/") {
      navigate(sectionId ? `/#${sectionId}` : "/");
      return;
    }

    const el = sectionId ? document.getElementById(sectionId) : null;
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  return (
    <nav className="desktop-nav">
      <a href="/" aria-label="Accueil" onClick={(e) => goToSection(e, null)}>
        <i className="fas fa-film" aria-hidden="true"></i>
      </a>
      <ul>
        <li>
          <Link to="/films">Films</Link>
        </li>
        <li>
          <Link to="/series">Séries</Link>
        </li>
        <li>
          <a
            href="/#title-category"
            onClick={(e) => goToSection(e, "title-category")}
          >
            Populaires
          </a>
        </li>
      </ul>
    </nav>
  );
}

export default Header;
