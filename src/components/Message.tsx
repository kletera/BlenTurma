import "./Message.css";

export type MessageData = {
  id: number;
  author: string;
  avatarSrc: string;
  content: string;
};

type MessageProps = Omit<MessageData, "id">;

export default function Message({ author, avatarSrc, content }: MessageProps) {
  return (
    <article className="message">
      <img className="messageAvatar" src={avatarSrc} alt="" />
      <div className="messageBody">
        <p className="messageAuthor">{author}</p>
        <p className="messageContent">{content}</p>
      </div>
    </article>
  );
}
