import { Message } from "@/lib/types";
import MessageList from "./MessageList";
import ChatInput from "./ChatInput";

type Props = {
  messages: Message[];
  input: string;
  loading: boolean;
  model: string;
  onInputChange: (val: string) => void;
  onSend: () => void;
  onMenu: () => void;
};

export default function ChatPanel({ messages, input, loading, model, onInputChange, onSend, onMenu }: Props) {
  return (
    <div className="chat-panel">
      <div className="chat-header">
        <span className="chat-header-title">// técnicas digitales III — agente FIR/IIR · utn frp 2026</span>
        <button className="menu-btn" onClick={onMenu}>[opciones]</button>
      </div>

      <MessageList messages={messages} loading={loading} model={model} />

      <ChatInput
        value={input}
        loading={loading}
        onChange={onInputChange}
        onSend={onSend}
      />
    </div>
  );
}