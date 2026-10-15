import { useState } from "react";
import type { SubmitEvent } from "react";
import { Plus } from "lucide-react";
import "../assets/css/MessageInput.css";

type MessageInputProps = {
  onSend: (content: string) => void;
  /** Action du bouton « + » (pièce jointe, etc.) */
  onAdd?: () => void;
  placeholder?: string;
};

export default function MessageInput({
  onSend,
  onAdd,
  placeholder = "Entrer un message",
}: MessageInputProps) {
  const [value, setValue] = useState("");

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const content = value.trim();
    if (!content) return;
    onSend(content);
    setValue("");
  };

  return (
    <form className="messageInput" onSubmit={handleSubmit}>
      <button
        type="button"
        className="messageInputAdd"
        aria-label="Ajouter"
        onClick={onAdd}
      >
        <Plus size={28} strokeWidth={1.75} aria-hidden="true" />
      </button>
      <input
        className="messageInputField"
        type="text"
        placeholder={placeholder}
        aria-label={placeholder}
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
    </form>
  );
}
