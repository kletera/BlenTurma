import { useState  } from "react";
import type { SubmitEvent } from "react";
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'
import "../assets/css/Connexion.css";

type LoginFormProps = {
  onSubmit?: (credentials: { username: string; password: string }) => void;
};

export default function Connexion({ onSubmit }: LoginFormProps) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit?.({ username, password });
    login()
    navigate('/actualite', { replace: true })
  };

  return (
    <main>
      <form className="loginForm" onSubmit={handleSubmit}>
        <h1 className="loginFormTitle">Connexion</h1>
        <p className="loginFormSubtitle">
          Accédez à votre espace collaborateur
        </p>

        <div className="loginFormField">
          <label htmlFor="username">
            Identifiant <span className="loginFormRequired">*</span>
          </label>
          <input id="username" name="username" type="text" placeholder="Identifiant" autoComplete="username" required value={username} onChange={(e) => setUsername(e.target.value)}
          />
        </div>

        <div className="loginFormField">
          <label htmlFor="password">
            Mot de passe <span className="loginFormRequired">*</span>
          </label>
          <input id="password" name="password" type="password" placeholder="Mot de passe" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button type="submit" className="loginFormSubmit">
          Se connecter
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


