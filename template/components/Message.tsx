import '../assets/css/Message.css'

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
      <img className="avatarImg" src={avatarSrc} alt="" />
      <div className="messageBody">
        <p className="avatarUsername">{author}</p>
        <p className="messageContent">{content}</p>
      </div>
    </article>
  );
}
