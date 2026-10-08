import { useState } from "react";
import "../assets/css/Connexion.css";

type LoginFormProps = {
  onSubmit?: (credentials: { username: string; password: string }) => void;
};

export default function Connexion({ onSubmit }: LoginFormProps) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit?.({ username, password });
  };

  return (
    <form className="login-form" onSubmit={handleSubmit}>
      <h1 className="login-form-title">Connexion</h1>
      <p className="login-form-subtitle">
        Accédez à votre espace collaborateur
      </p>

      <div className="login-form-field">
        <label htmlFor="username">
          Identifiant <span className="login-form-required">*</span>
        </label>
        <input
          id="username"
          name="username"
          type="text"
          placeholder="Identifiant"
          autoComplete="username"
          required
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
      </div>

      <div className="login-form__field">
        <label htmlFor="password">
          Mot de passe <span className="login-form__required">*</span>
        </label>
        <input
          id="password"
          name="password"
          type="password"
          placeholder="Mot de passe"
          autoComplete="password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>

      <a className="login-form-forgot" href="#mot-de-passe-oublie">
        Mot de passe oublié ?
      </a>

      <button type="submit" className="login-form-submit">
        Se connecter
      </button>

      <div className="login-form-divider" role="separator">
        <span>ou</span>
      </div>

      <p className="login-form-signup">
        Pas encore de compte ? <a href="#inscription">Créer un compte</a>
      </p>
    </form>
  );
}


