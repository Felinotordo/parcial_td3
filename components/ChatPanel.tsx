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
  onExample: (text: string) => void;
};

export default function ChatPanel({ messages, input, loading, model, onInputChange, onSend, onExample }: Props) {
  return (
    <div style={{
      flex: 1,
      display: "flex",
      flexDirection: "column",
      borderRight: "1px solid #222",
      minWidth: 0,
      minHeight: 0,
    }}>
      <div className="pad" style={{
        padding: "14px 20px",
        borderBottom: "1px solid #222",
        color: "#4af",
        fontSize: 11,
        flexShrink: 0,
      }}>
        // FIR vs IIR Advisor · digital techniques III · utn frp 2026
      </div>

      <MessageList messages={messages} loading={loading} model={model} onExample={onExample} />

      <ChatInput
        value={input}
        loading={loading}
        onChange={onInputChange}
        onSend={onSend}
      />
    </div>
  );
}