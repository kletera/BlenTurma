// src/components/Deconnexion.tsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { LogOut } from "lucide-react";
import { useAuth } from "../auth/AuthContext";

type DeconnexionProps = {
  /** Appelé après la déconnexion (ex: fermer le menu) */
  onDone?: () => void;
  /** Affiche ou non le texte à côté de l'icône */
  showLabel?: boolean;
  className?: string;
};

export default function Deconnexion({
  onDone,
  showLabel = true,
  className = "userMenuItem",
}: DeconnexionProps) {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleLogout = async () => {
    if (loading) return;
    setLoading(true);
    try {
      // Fonctionne que logout soit synchrone ou asynchrone
      await logout();
    } catch (error) {
      console.error("Erreur lors de la déconnexion :", error);
    } finally {
      setLoading(false);
      onDone?.();
      navigate("/", { replace: true });
    }
  };

  return (
    <button
      type="button"
      role="menuitem"
      className={className}
      onClick={handleLogout}
      disabled={loading}
      aria-busy={loading}
    >
      <LogOut size={28} strokeWidth={1.75} aria-hidden="true" />
      {showLabel && <span>{loading ? "Déconnexion…" : "Déconnexion"}</span>}
    </button>
  );
}