import { useState, useMemo } from "react";
import type { SubmitEvent } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";
import { CircleX } from "lucide-react";
import "../assets/css/Connexion.css";

const XSS_PATTERN =/<\s*\/?\s*[a-z!]|<|>|javascript\s*:|data\s*:\s*text\/html|vbscript\s*:|on\w+\s*=|&#x?[0-9a-f]+;?|%3c|%3e/i;

function containsXss(value: string): boolean {
  return XSS_PATTERN.test(value);
}

type LoginFields = {
  username: string;
  password: string;
};

/** Renvoie true si tous les champs sont remplis et sans contenu suspect */
function isLoginValid({ username, password }: LoginFields): boolean {
  const user = username.trim();

  if (!user || !password) return false;
  if (containsXss(user)) return false;

  return true;
}

type LoginFormProps = {
  /** Peut lancer une erreur (throw) si les identifiants sont invalides */
  onSubmit?: (credentials: { username: string; password: string }) => void | Promise<void>;
};

export default function Connexion({ onSubmit }: LoginFormProps) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  // Le bouton est actif uniquement si tout est valide
  const formValid = useMemo(
    () => isLoginValid({ username, password }),
    [username, password]
  );

  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    // Garde-fou : on revérifie à la soumission
    if (!formValid || loading) return;

    setLoading(true);
    setError("");

    try {
      await onSubmit?.({ username: username.trim(), password });
      login();
      navigate("/actualite", { replace: true });
    } catch {
      // Affiché uniquement après un clic sur "Se connecter"
      setError("Erreur login ou mot de passe invalide");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main>
      <form className="loginForm" onSubmit={handleSubmit} noValidate>
        <h1 className="loginFormTitle">Connexion</h1>
        <p className="loginFormSubtitle">
          Accédez à votre espace collaborateur
        </p>

        <div className="loginFormField">
          <label htmlFor="username">
            Identifiant <span className="loginFormRequired">*</span>
          </label>
          <input
            id="username"
            name="username"
            type="text"
            placeholder="Identifiant"
            autoComplete="username"
            required
            value={username}
            onChange={(e) => {
              setUsername(e.target.value);
              setError("");
            }}
          />
        </div>

        <div className="loginFormField">
          <label htmlFor="password">
            Mot de passe <span className="loginFormRequired">*</span>
          </label>
          <input
            id="password"
            name="password"
            type="password"
            placeholder="Mot de passe"
            autoComplete="current-password"
            required
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setError("");
            }}
          />
        </div>

        {/* Message d'erreur : visible seulement si une tentative a échoué */}
        {error && (
          <p className="errMessage" role="alert">
            <CircleX /> {error}
          </p>
        )}

        <button
          type="submit"
          className="loginFormSubmit"
          disabled={!formValid || loading}
          aria-busy={loading}
        >
          {loading ? "Connexion…" : "Se connecter"}
        </button>

        <a className="loginFormForgot" href="#mot-de-passe-oublie">
          Mot de passe oublié ?
        </a>

        <div className="loginFormDivider" role="separator">
          <span>ou</span>
        </div>

        <p className="loginFormSignup">
          Pas encore de compte ? <a href="#inscription">Créer un compte</a>
        </p>
      </form>
    </main>
  );
}


