import { useEffect, useRef } from "react";
import { Message } from "@/lib/types";

type Props = {
  messages: Message[];
  loading: boolean;
  model: string;
};

export default function MessageList({ messages, loading, model }: Props) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  return (
    <div className="msg-list" style={{ flex: 1, overflowY: "auto", padding: "20px", display: "flex", flexDirection: "column", gap: 20 }}>
      {messages.length === 0 && (
        <div style={{ color: "#333", fontSize: 12, marginTop: 8 }}>
          <div>// escribí una consulta para empezar.</div>
          <div style={{ marginTop: 8 }}>// ejemplos:</div>
          <div style={{ marginTop: 4, color: "#2a2a2a" }}>
            &gt; fs=500Hz, RAM=2kB, necesito fase lineal<br />
            &gt; cuál es la diferencia entre FIR y IIR<br />
            &gt; recomendame un filtro para ECG con STM32
          </div>
        </div>
      )}

      {messages.map((msg, i) => (
        <div key={i} style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          <div style={{ fontSize: 10, color: msg.role === "user" ? "#fa4" : "#4af" }}>
            {msg.role === "user"
              ? "[vos]"
              : `[agente]${msg.model ? ` · ${msg.model}` : ""}${msg.tokens ? ` · ${msg.tokens} tokens` : ""}`
            }
          </div>
          <div className="msg-body" style={{
            background: msg.role === "user" ? "#1a1a1a" : "#111",
            border: `1px solid ${msg.role === "user" ? "#2a2a2a" : "#1e2e1e"}`,
            padding: "10px 14px",
            whiteSpace: "pre-wrap",
            lineHeight: 1.75,
            color: msg.role === "user" ? "#ddd" : "#b8d8b8",
          }}>
            {msg.content}
          </div>
        </div>
      ))}

      {loading && (
        <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          <div style={{ fontSize: 10, color: "#4af" }}>[agente] · {model}</div>
          <div style={{
            background: "#111",
            border: "1px solid #1e2e1e",
            padding: "10px 14px",
            color: "#555",
          }}>
            // procesando...
          </div>
        </div>
      )}

      <div ref={bottomRef} />
    </div>
  );
}