"use client";
import { useState } from "react";
import { MODELS } from "@/lib/constants";
import { Message, TokenStats } from "@/lib/types";
import ChatPanel from "@/components/ChatPanel";
import SidePanel from "@/components/SidePanel";

export default function Home() {
  const [messages, setMessages]       = useState<Message[]>([]);
  const [input, setInput]             = useState("");
  const [loading, setLoading]         = useState(false);
  const [model, setModel]             = useState(MODELS[0]);
  const [tokenStats, setTokenStats]   = useState<TokenStats>({});
  const [panelOpen, setPanelOpen]     = useState(false);

  async function sendMessage(text?: string) {
    const userMsg = (text ?? input).trim();
    if (!userMsg || loading) return;
    setInput("");
    setMessages(prev => [...prev, { role: "user", content: userMsg }]);
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: userMsg, model, history: messages }),
      });

      const data = await res.json();

      if (data.error === "rate_limit") {
        setMessages(prev => [...prev, {
          role: "assistant",
          content: `// rate limit reached on ${data.model}. switch model or wait a minute.`,
        }]);
      } else if (!res.ok || typeof data.response !== "string") {
        setMessages(prev => [...prev, {
          role: "assistant",
          content: "// the server couldn't answer right now. please try again in a moment.",
        }]);
      } else {
        const tokensUsed = data.usage?.total_tokens ?? 0;
        setMessages(prev => [...prev, {
          role: "assistant",
          content: data.response,
          model: data.model_used,
          tokens: tokensUsed,
        }]);
        setTokenStats(prev => ({
          ...prev,
          [data.model_used]: [...(prev[data.model_used] ?? []), { t: Date.now(), n: tokensUsed }],
        }));
      }
    } catch {
      setMessages(prev => [...prev, {
        role: "assistant",
        content: "// network error.",
      }]);
    }

    setLoading(false);
  }

  return (
    <div className="app-root" style={{
      display: "flex",
      height: "100vh",
      background: "#0d0d0d",
      color: "#c8c8c8",
      fontFamily: "'Courier New', Courier, monospace",
      fontSize: 13,
      overflow: "hidden",
    }}>
      <ChatPanel
        messages={messages}
        input={input}
        loading={loading}
        model={model}
        onInputChange={setInput}
        onSend={() => sendMessage()}
        onExample={sendMessage}
      />
      <button className="panel-toggle" onClick={() => setPanelOpen(o => !o)}>
        {panelOpen ? "[hide panel]" : "[model / tokens]"}
      </button>
      <SidePanel
        open={panelOpen}
        model={model}
        tokenStats={tokenStats}
        onModelChange={setModel}
        onClear={() => { setMessages([]); setTokenStats({}); }}
      />
    </div>
  );
}