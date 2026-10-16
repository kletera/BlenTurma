import { LogOut, User } from "lucide-react";

type PopUpNav = {
  onAccount?: () => void;
  onLogout?: () => void;
  /** Permet au parent de gérer le positionnement */
  className?: string;
};

export default function PopUpNav({
  onAccount,
  onLogout,
  className = "",
}: PopUpNav) {
  return (
    <ul className={`userMenu ${className}`.trim()} role="menu">
      <li role="none">
        <button
          type="button"
          role="menuitem"
          className="userMenuItem"
          onClick={onAccount}
        >
          <User size={28} strokeWidth={1.75} aria-hidden="true" />
          <span>Mon compte</span>
        </button>
      </li>
      <li role="none">
        <button
          type="button"
          role="menuitem"
          className="userMenuItem"
          onClick={onLogout}
        >
          <LogOut size={28} strokeWidth={1.75} aria-hidden="true" />
          <span>Déconnexion</span>
        </button>
      </li>
    </ul>
  );
}