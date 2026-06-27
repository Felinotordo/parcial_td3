import { MODELS } from "@/lib/constants";

type Props = {
  model: string;
  onModelChange: (model: string) => void;
};

export default function ModelSelector({ model, onModelChange }: Props) {
  return (
    <div>
      <div style={{ color: "#4af", fontSize: 10, marginBottom: 12 }}>[modelo activo]</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {MODELS.map(m => (
          <button
            key={m}
            onClick={() => onModelChange(m)}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              fontFamily: "'Courier New', Courier, monospace",
              fontSize: 12,
              padding: 0,
              textAlign: "left",
              color: model === m ? "#4f4" : "#555",
              lineHeight: 1.5,
            }}
          >
            {model === m ? "▶ " : "  "}{m}
          </button>
        ))}
      </div>
    </div>
  );
}