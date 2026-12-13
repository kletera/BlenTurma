import "./Footer.css";

type FooterProps = {
  logoSrc?: string;
  privacyHref?: string;
  linkedinHref?: string;
  githubHref?: string;
};

export default function Footer({
}: FooterProps) {
  return (
    <footer className="footer">
      <a href="/" className="footerBrand" aria-label="Accueil">
        <img src="/LOGO.png" alt="Logo" />
      </a>

      <a className="footerPrivacy" href="">
        Politique de confidentialité
      </a>

      <ul className="footerSocials">
        <li>
          <a href="" aria-label="LinkedIn" target="_blank">
            <img src="" alt="LinkedIn"/>
          </a>
        </li>
        <li>
          <a href="" aria-label="GitHub" target="_blank">
            <img src="" alt="GitHub"  />
          </a>
        </li>
      </ul>
    </footer>
  );
}
