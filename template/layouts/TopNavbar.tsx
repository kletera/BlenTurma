import { Link } from "react-router-dom";
import "./TopNavbar.css";

type TopNavbarProps = {
  logoSrc?: string;
  onLogin?: () => void;
  onSignup?: () => void;
};

export default function TopNavbar({
  onLogin,
  onSignup,
}: TopNavbarProps) {
  return (
    <header className="topNavbar">
      <a href="/" className="topNavbarBrand" aria-label="Accueil">
        <img src="/LOGO.png" alt="Logo" />
      </a>

      <div className="topNavbarActions">
        <button type="button" className="topNavbarButton" onClick={onLogin}>
          <Link to="/connexion">Se connecter</Link>
        </button>
        <button type="button" className="topNavbarButton" onClick={onSignup}>
          <Link to="/inscription">S'inscrire</Link>
          
        </button>
      </div>
    </header>
  );
}
