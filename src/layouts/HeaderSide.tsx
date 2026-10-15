import { Bell, CalendarDays, Home, MessageCircle } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { LucideIcon } from "lucide-react";
import "./HeaderSide.css";
import PopUpNav from "../components/PopUpNav";

type NavItem = {
  label: string;
  href: string;
  icon: LucideIcon;
};

const NAV_ITEMS: NavItem[] = [
  { label: "Actualités", href: "#actualites", icon: Home },
  { label: "Discussion", href: "#discussion", icon: MessageCircle },
  { label: "Calendrier", href: "#calendrier", icon: CalendarDays },
  { label: "Notifications", href: "#notifications", icon: Bell },
];

type SidebarProps = {
  /** Version réduite : icônes seules */
  collapsed?: boolean;
  userName?: string;
  /** Image aléatoire par défaut */
  logoSrc?: string;
  avatarSrc?: string;
  onAccount?: () => void;
  onLogout?: () => void;
};

export default function Sidebar({
  collapsed = false,
  userName = "Nom",
  avatarSrc = "https://i.pravatar.cc/150?img=12",
  onAccount,
  onLogout,
}: SidebarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const userRef = useRef<HTMLDivElement>(null);

  // Fermeture au clic extérieur et à la touche Échap
  useEffect(() => {
    if (!menuOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (userRef.current && !userRef.current.contains(event.target as Node)) {
        setMenuOpen(false);
      }
    };
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [menuOpen]);

  const handleAction = (action?: () => void) => {
    setMenuOpen(false);
    action?.();
  };
  return (
    <aside
      className={`headerSide ${collapsed ? "headerSideCollapsed" : ""}`}>
      <img className="headerSideLogo" src="/LOGO.png" alt="Logo" />

      <nav className="headerSideNav">
        <ul className="headerSideList">
          {NAV_ITEMS.map(({ label, href, icon: Icon }) => (
            <li key={label}>
              <a
                className="headerSideLink"
                href={href}
                aria-label={collapsed ? label : undefined}
                title={collapsed ? label : undefined}
              >
                <Icon size={32} strokeWidth={1.75} aria-hidden="true" />
                {!collapsed && <span>{label}</span>}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="avatarUser" ref={userRef} style={{marginTop: "auto"}}>
        {menuOpen && (
          <PopUpNav
            className="headerSideMenu"
            onAccount={() => handleAction(onAccount)}
            onLogout={() => handleAction(onLogout)}
          />
        )}

        <button type="button" className="avatarPosition" aria-haspopup="menu" aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
          <img className="avatarImg" src={avatarSrc} alt={`Image de l'utilisateur ${userName}`} />
          <span className="avatarStatus" title="En ligne" />
        </button>

        {!collapsed && <span className="headerSideUsername">{userName}</span>}
      </div>
    </aside>
  );
}