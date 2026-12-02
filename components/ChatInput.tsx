import { useRef } from "react";

type Props = {
  value: string;
  loading: boolean;
  onChange: (val: string) => void;
  onSend: () => void;
};

export default function ChatInput({ value, loading, onChange, onSend }: Props) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  return (
    <div className="pad" style={{
      borderTop: "1px solid #222",
      padding: "14px 20px",
      flexShrink: 0,
    }}>
      <textarea
        ref={textareaRef}
        className="chat-textarea"
        rows={3}
        value={value}
        onChange={e => onChange(e.target.value)}
        onKeyDown={e => {
          if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            onSend();
          }
        }}
        placeholder="// type your question... (shift+enter for a new line)"
        style={{
          width: "100%",
          background: "#1a1a1a",
          color: "#c8c8c8",
          border: "1px solid #2a2a2a",
          fontFamily: "'Courier New', Courier, monospace",
          fontSize: 13,
          padding: "10px 12px",
          resize: "none",
          outline: "none",
          lineHeight: 1.6,
          boxSizing: "border-box",
        }}
      />
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8, alignItems: "center" }}>
        <span style={{ fontSize: 10, color: "#333" }}>shift+enter for a new line</span>
        <button
          onClick={onSend}
          disabled={loading}
          style={{
            background: "none",
            border: "1px solid #333",
            fontFamily: "'Courier New', Courier, monospace",
            fontSize: 12,
            cursor: loading ? "not-allowed" : "pointer",
            color: loading ? "#444" : "#4af",
            padding: "4px 14px",
          }}
        >
          {loading ? "// ..." : "[send]"}
        </button>
      </div>
    </div>
  );
}