import "./TopNavbar.css";

type TopNavbarProps = {
  logoSrc?: string;
  onLogin?: () => void;
  onSignup?: () => void;
};

export default function TopNavbar({
  logoSrc = "https://picsum.photos/seed/logo/200",
  onLogin,
  onSignup,
}: TopNavbarProps) {
  return (
    <header className="top-navbar">
      <a href="/" className="top-navbar__brand" aria-label="Accueil">
        <img src={logoSrc} alt="Logo" />
      </a>

      <div className="top-navbar__actions">
        <button type="button" className="top-navbar__button" onClick={onLogin}>
          Se connecter
        </button>
        <button type="button" className="top-navbar__button" onClick={onSignup}>
          S'inscrire
        </button>
      </div>
    </header>
  );
}
