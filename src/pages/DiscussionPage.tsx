import { useEffect, useMemo, useRef, useState } from "react";
import { Search, User } from "lucide-react";
import Message from "../components/Message";
import type { MessageData } from "../components/Message";
import MessageInput from "../components/MessageInput";
import "../assets/css/DiscussionPage.css";

type Tab = "private" | "group";

const TABS: { id: Tab; label: string }[] = [
  { id: "private", label: "Messages privés" },
  { id: "group", label: "Groupe" },
];

const CHANNELS: Record<Tab, string[]> = {
  private: ["Bernard", "Marc", "Natalie"],
  group: ["La comptabilité c'est nous"],
};

const INITIAL_MESSAGES: MessageData[] = [
  {
    id: 1,
    author: "Bernard",
    avatarSrc: "https://i.pravatar.cc/128?img=13",
    content: "Salut l'Equipe, hâte de travailler ensemble",
  },
  {
    id: 2,
    author: "Marc",
    avatarSrc: "https://i.pravatar.cc/128?img=12",
    content: "De même Bernard",
  },
  {
    id: 3,
    author: "Natalie",
    avatarSrc: "https://i.pravatar.cc/128?img=47",
    content: "Heureuse de faire partie de l'équipe.",
  },
];

const CURRENT_USER = {
  name: "Moi",
  avatarSrc: "https://i.pravatar.cc/128?img=5",
};

export default function DiscussionPage() {
  const [activeTab, setActiveTab] = useState<Tab>("group");
  const [query, setQuery] = useState("");
  const [activeChannel, setActiveChannel] = useState(CHANNELS.group[0]);
  const [messages, setMessages] = useState<MessageData[]>(INITIAL_MESSAGES);
  const endRef = useRef<HTMLDivElement>(null);

  const channels = useMemo(
    () =>
      CHANNELS[activeTab].filter((name) =>
        name.toLowerCase().includes(query.trim().toLowerCase()),
      ),
    [activeTab, query],
  );

  // Défile jusqu'au dernier message
  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end" });
  }, [messages]);

  const handleTabChange = (tab: Tab) => {
    setActiveTab(tab);
    setActiveChannel(CHANNELS[tab][0]);
  };

  const handleSend = (content: string) => {
    setMessages((prev) => [
      ...prev,
      {
        id: Date.now(),
        author: CURRENT_USER.name,
        avatarSrc: CURRENT_USER.avatarSrc,
        content,
      },
    ]);
  };

  return (
    <div className="discussionPage">
      {/* ---------- Colonne de gauche ---------- */}
      <aside className="discussionSide" aria-label="Conversations">
        <div className="discussionSideHeader" />

        <div className="discussionSideTop">
          <label className="discussionSearch">
            <Search size={24} strokeWidth={1.75} aria-hidden="true" />
            <input
              type="search"
              placeholder="Recherche"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </label>

          <div className="discussionTabs" role="group" aria-label="Type de conversation">
            {TABS.map(({ id, label }) => (
              <button
                key={id}
                type="button"
                className={`discussionTab ${activeTab === id ? "discussionTabActive" : ""}`}
                aria-pressed={activeTab === id}
                onClick={() => handleTabChange(id)}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <ul className="discussionChannels">
          {channels.map((name) => (
            <li key={name}>
              <button
                type="button"
                className={`discussionChannel ${activeChannel === name ? "discussionChannelActive" : ""}`}
                onClick={() => setActiveChannel(name)}
              >
                {activeTab === "group" ? `# ${name}` : name}
              </button>
            </li>
          ))}
        </ul>
      </aside>

      {/* ---------- Zone principale ---------- */}
      <main className="discussionMain">
        <header className="discussionHeader">
          <h1>{activeChannel}</h1>
          <button type="button" className="discussionProfile" aria-label="Profil">
            <User size={32} strokeWidth={1.75} aria-hidden="true" />
          </button>
        </header>

        <section className="discussionMessages" aria-live="polite">
          {messages.map(({ id, ...message }) => (
            <Message key={id} {...message} />
          ))}
          <div ref={endRef} />
        </section>

        <div className="discussionComposer">
          <MessageInput onSend={handleSend} />
        </div>
      </main>
    </div>
  );
}
