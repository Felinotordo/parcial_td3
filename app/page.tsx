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
  const [panelOpen, setPanelOpen]   = useState(false);

  async function sendMessage() {
    if (!input.trim() || loading) return;
    const userMsg = input.trim();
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
          content: `// rate limit alcanzado en ${data.model}. cambiá de modelo.`,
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
          [data.model_used]: (prev[data.model_used] ?? 0) + tokensUsed,
        }));
      }
    } catch {
      setMessages(prev => [...prev, {
        role: "assistant",
        content: "// error de red.",
      }]);
    }

    setLoading(false);
  }

  return (
    <div className="app">
      <ChatPanel
        messages={messages}
        input={input}
        loading={loading}
        model={model}
        onInputChange={setInput}
        onSend={sendMessage}
        onMenu={() => setPanelOpen(true)}
      />
      <SidePanel
        open={panelOpen}
        onClose={() => setPanelOpen(false)}
        model={model}
        tokenStats={tokenStats}
        onModelChange={setModel}
        onClear={() => { setMessages([]); setTokenStats({}); }}
      />
    </div>
  );
}