import { Bell, CalendarDays, Home, MessageCircle } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import "./Sidebar.css";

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
};

export default function Sidebar({
  collapsed = false,
  userName = "Nom",
  logoSrc = "https://picsum.photos/seed/logo/200",
  avatarSrc = "https://i.pravatar.cc/150?img=12",
}: SidebarProps) {
  return (
    <aside
      className={`sidebar ${collapsed ? "sidebar--collapsed" : ""}`}
      aria-label="Navigation principale"
    >
      <img className="sidebar__logo" src={logoSrc} alt="Logo" />

      <nav className="sidebar__nav">
        <ul className="sidebar__list">
          {NAV_ITEMS.map(({ label, href, icon: Icon }) => (
            <li key={label}>
              <a
                className="sidebar__link"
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

      <div className="sidebar__user">
        <div className="sidebar__avatar">
          <img src={avatarSrc} alt={collapsed ? userName : ""} />
          <span className="sidebar__status" title="En ligne" />
        </div>
        {!collapsed && <span className="sidebar__username">{userName}</span>}
      </div>
    </aside>
  );
}
