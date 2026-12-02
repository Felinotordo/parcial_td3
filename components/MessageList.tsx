import { useEffect, useRef } from "react";
import ReactMarkdown from "react-markdown";
import { Message } from "@/lib/types";
import ResultCard from "./ResultCard";

type Props = {
  messages: Message[];
  loading: boolean;
  model: string;
  onExample: (text: string) => void;
};

const EXAMPLES = [
  "fs=500Hz, RAM=2kB, I need linear phase",
  "What's the difference between FIR and IIR?",
  "Recommend a filter for ECG on an STM32",
  "Hola, ¿qué filtro me conviene para un ESP32 sin FPU?",
];

export default function MessageList({ messages, loading, model, onExample }: Props) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  return (
    <div className="pad" style={{
      flex: 1,
      minHeight: 0,
      overflowY: "auto",
      overflowWrap: "anywhere",
      padding: "20px",
      display: "flex",
      flexDirection: "column",
      gap: 20,
    }}>
      {messages.length === 0 && (
        <div style={{ color: "#666", fontSize: 12, marginTop: 8 }}>
          <div style={{ color: "#4af", fontSize: 16, marginBottom: 6 }}>FIR vs IIR Advisor</div>
          <div>// describe your constraints (fs, memory, compute, phase, noise, latency) and get a justified recommendation.</div>
          <div style={{ marginTop: 14 }}>// try one:</div>
          <div style={{ marginTop: 8, display: "flex", flexWrap: "wrap", gap: 8 }}>
            {EXAMPLES.map(ex => (
              <button key={ex} className="chip" onClick={() => onExample(ex)}>
                &gt; {ex}
              </button>
            ))}
          </div>
        </div>
      )}

      {messages.map((msg, i) => (
        <div key={i} style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          <div style={{ fontSize: 10, color: msg.role === "user" ? "#fa4" : "#4af" }}>
            {msg.role === "user"
              ? "[you]"
              : `[agent]${msg.model ? ` · ${msg.model}` : ""}${msg.tokens ? ` · ${msg.tokens} tokens` : ""}`
            }
          </div>
          {msg.role === "assistant" && <ResultCard text={msg.content} />}
          <div className={msg.role === "assistant" ? "md" : undefined} style={{
            background: msg.role === "user" ? "#1a1a1a" : "#111",
            border: `1px solid ${msg.role === "user" ? "#2a2a2a" : "#1e2e1e"}`,
            padding: "10px 14px",
            whiteSpace: msg.role === "user" ? "pre-wrap" : "normal",
            lineHeight: 1.75,
            color: msg.role === "user" ? "#ddd" : "#b8d8b8",
          }}>
            {msg.role === "user" ? msg.content : <ReactMarkdown>{msg.content}</ReactMarkdown>}
          </div>
        </div>
      ))}

      {loading && (
        <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          <div style={{ fontSize: 10, color: "#4af" }}>[agent] · {model}</div>
          <div style={{
            background: "#111",
            border: "1px solid #1e2e1e",
            padding: "10px 14px",
            color: "#555",
          }}>
            // thinking...
          </div>
        </div>
      )}

      <div ref={bottomRef} />
    </div>
  );
}
