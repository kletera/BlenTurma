import { User } from "lucide-react";
import Deconnexion from "./Deconnexion ";

type PopUpNavProps = {
  onAccount?: () => void;
  /** Appelé après la déconnexion, utile pour fermer le menu */
  onClose?: () => void;
  className?: string;
};

export default function PopUpNav({
  onAccount,
  onClose,
  className = "",
}: PopUpNavProps) {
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
        <Deconnexion onDone={onClose} />
      </li>
    </ul>
  );
}