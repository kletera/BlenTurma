import { Bell, CalendarDays, Home, MessageCircle } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import "./HeaderSide.css";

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
      className={`headerSide ${collapsed ? "headerSideCollapsed" : ""}`}
      aria-label="Navigation principale"
    >
      <img className="headerSideLogo" src={logoSrc} alt="Logo" />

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

      <div className="headerSideUser">
        <div className="headerSideAvatar">
          <img src={avatarSrc} alt={collapsed ? userName : ""} />
          <span className="headerSideStatus" title="En ligne" />
        </div>
        {!collapsed && <span className="headerSideUsername">{userName}</span>}
      </div>
    </aside>
  );
}
