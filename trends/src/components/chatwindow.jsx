import { useChat } from './chatcontent.jsx';
import MessageRenderer from './messagerenderer.jsx';

export default function ChatWindow() {
  const { state } = useChat();

  return (
    <div className="chat-window">
      {state.messages.map((msg, i) => (
        <MessageRenderer key={i} msg={msg} />
      ))}
    </div>
  );
}


