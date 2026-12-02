import { TokenStats } from "@/lib/types";
import ModelSelector from "./ModelSelector";
import TokenStatsPanel from "./TokenStats";

type Props = {
  model: string;
  tokenStats: TokenStats;
  open: boolean;
  onModelChange: (model: string) => void;
  onClear: () => void;
};

export default function SidePanel({ model, tokenStats, open, onModelChange, onClear }: Props) {
  return (
    <div className={`side-panel${open ? " open" : ""}`} style={{
      width: 260,
      flexShrink: 0,
      display: "flex",
      flexDirection: "column",
      padding: "20px 16px",
      gap: 28,
      overflowY: "auto",
    }}>
      <ModelSelector model={model} onModelChange={onModelChange} />
      <TokenStatsPanel tokenStats={tokenStats} />

      <div>
        <button
          onClick={onClear}
          style={{
            background: "none",
            border: "1px solid #222",
            fontFamily: "'Courier New', Courier, monospace",
            fontSize: 11,
            cursor: "pointer",
            color: "#555",
            padding: "4px 10px",
          }}
        >
          [clear chat]
        </button>
      </div>
    </div>
  );
}