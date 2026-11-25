import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { Search, User } from "lucide-react";
import Message from "../components/Message";
import type { MessageData } from "../components/Message";
import MessageInput from "../components/MessageInput";
import "../assets/css/DiscussionPage.css";

type Tab = "private" | "group";

const tabs: { id: Tab; label: string }[] = [
  { id: "private", label: "Messages privés" },
  { id: "group", label: "Groupe" },
];

const channel: Record<Tab, string[]> = {
  private: ["Bernard", "Marc", "Natalie"],
  group: ["La comptabilité c'est nous"],
};

const channelDefault = channel.group[0];


const cx = (...classes: (string | false)[]) => classes.filter(Boolean).join(" ");

/* ---------- Données de démonstration ---------- */

const currentUser = { name: "Moi", avatarSrc: `https://i.pravatar.cc/128?img=5` };

const TestAutors = [
  { author: "Bernard", avatarSrc: `https://i.pravatar.cc/128?img=13` },
  { author: "Marc", avatarSrc: `https://i.pravatar.cc/128?img=12` },
  { author: "Natalie", avatarSrc: `https://i.pravatar.cc/128?img=47` },
];

const TestPhrase = [
  "Vous avez vu le dernier rapport ?",
  "Je regarde ça cet après-midi.",
  "Les chiffres du trimestre sont à jour.",
  "On se cale une réunion demain ?",
  "Quelqu'un a la facture du fournisseur ?",
  "Je l'ai envoyée par mail hier soir.",
  "Parfait, merci !",
  "Il manque une pièce justificative.",
];

const PAGE_SIZE = 25;               // taille d'une page
const OLDER_MESSAGES_COUNT = 90;    // taille de l'historique simulé
const LOAD_THRESHOLD_PX = 200;      // distance du haut qui déclenche le chargement

const histories = new Map<string, MessageData[]>();

function getHistory(channelName: string): MessageData[] {
  let history = histories.get(channelName);
  if (!history) {
    // Messages de démonstration (ids négatifs, du plus ancien au plus récent)
    history = Array.from({ length: OLDER_MESSAGES_COUNT }, (_, i) => ({
      id: i - OLDER_MESSAGES_COUNT,
      ...TestAutors[i % TestAutors.length],
      content: `${TestPhrase[i % TestPhrase.length]} (#${i + 1})`,
    }));
    histories.set(channelName, history);
  }
  return history;
}

/** Renvoie les `limit` messages qui précèdent `beforeId` (ou les plus récents si null). */
function fetchMessages(channelName: string, beforeId: number | null, limit: number) {
  return new Promise<{ messages: MessageData[]; hasMore: boolean }>((resolve) => {
    setTimeout(() => {
      const history = getHistory(channelName);
      const end =
        beforeId === null ? history.length : history.findIndex((m) => m.id === beforeId);
      const start = Math.max(0, end - limit);
      resolve({ messages: history.slice(start, end), hasMore: start > 0 });
    }, 400);
  });
}

/* ---------- Composant ---------- */

type ScrollAction =
  | { type: "bottom" }
  | { type: "restore"; height: number; top: number };

const SCROLL_BOTTOM: ScrollAction = { type: "bottom" };

export default function DiscussionPage() {
  const [activeTab, setActiveTab] = useState<Tab>("group");
  const [query, setQuery] = useState("");
  const [activeChannel, setActiveChannel] = useState(channelDefault);
  const [messages, setMessages] = useState<MessageData[]>([]);
  const [hasMore, setHasMore] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  const list = useRef<HTMLElement>(null);
  const loading = useRef(false);
  const request = useRef(0); 
  const scrollAction = useRef<ScrollAction | null>(null);

  const channels = useMemo(
    () =>
      channel[activeTab].filter((name) =>
        name.toLowerCase().includes(query.trim().toLowerCase()),
      ),
    [activeTab, query],
  );

  
  const loadMessages = useCallback(
    async (beforeId: number | null) => {
      if (loading.current) return;
      const tk = request.current;
      loading.current = true;
      setIsLoading(true);

      const page = await fetchMessages(activeChannel, beforeId, PAGE_SIZE);
      const lists = list.current;
      if (tk !== request.current || !lists) return;

      // Affichage par defaut des message plus ancien en bas
      scrollAction.current =
        beforeId === null
          ? SCROLL_BOTTOM
          : { type: "restore", height: lists.scrollHeight, top: lists.scrollTop };

      setMessages((prev) => [...page.messages, ...prev]);
      setHasMore(page.hasMore);
      setIsLoading(false);
      loading.current = false;
    },
    [activeChannel],
  );

  const loadOlder = useCallback(() => {
    if (hasMore && messages.length > 0) loadMessages(messages[0].id);
  }, [hasMore, messages, loadMessages]);

  // Réinitialise et charge les derniers messages à chaque changement de salon
  useEffect(() => {
    request.current++;
    loading.current = false;
    setMessages([]);
    setHasMore(true);
    loadMessages(null);
  }, [loadMessages]);

  // Applique le défilement voulu une fois le DOM mis à jour (avant l'affichage)
  useLayoutEffect(() => {
    const lists = list.current;
    const action = scrollAction.current;
    if (!lists || !action) return;

    lists.scrollTop =
      action.type === "bottom"
        ? lists.scrollHeight
        : lists.scrollHeight - action.height + action.top;
    scrollAction.current = null;
  }, [messages]);

  // Si la liste ne remplit pas encore la zone (grand écran), on charge la suite
  useEffect(() => {
    const lists = list.current;
    if (lists && !isLoading && lists.scrollHeight <= lists.clientHeight) loadOlder();
  }, [messages, isLoading, loadOlder]);

  const handleScroll = () => {
    if ((list.current?.scrollTop ?? Infinity) < LOAD_THRESHOLD_PX) loadOlder();
  };

  const handleTabChange = (tab: Tab) => {
    setActiveTab(tab);
    setActiveChannel(channel[tab][0]);
  };

  const handleSend = (content: string) => {
    const message: MessageData = {
      id: Date.now(),
      author: currentUser.name,
      avatarSrc: currentUser.avatarSrc,
      content,
    };
    getHistory(activeChannel).push(message);
    scrollAction.current = SCROLL_BOTTOM;
    setMessages((prev) => [...prev, message]);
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
            {tabs.map(({ id, label }) => (
              <button
                key={id}
                type="button"
                className={cx("discussionTab", activeTab === id && "discussionActive")}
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
                className={cx("discussionChannel", activeChannel === name && "discussionActive")}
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

        <section ref={list} className="discussionMessages" onScroll={handleScroll}>
          <div className="discussionHistoryStatus" aria-live="polite">
            {isLoading && messages.length > 0 && "Chargement des messages…"}
            {!hasMore && !isLoading && `Début de la conversation ${activeChannel}`}
          </div>

          {messages.map(({ id, ...message }) => (
            <Message key={id} {...message} />
          ))}
        </section>

        <div className="discussionComposer">
          <MessageInput onSend={handleSend} />
        </div>
      </main>
    </div>
  );
}
