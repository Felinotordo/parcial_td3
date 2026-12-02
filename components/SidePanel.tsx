import { TokenStats } from "@/lib/types";
import ModelSelector from "./ModelSelector";
import TokenStatsPanel from "./TokenStats";

type Props = {
  model: string;
  tokenStats: TokenStats;
  onModelChange: (model: string) => void;
  onClear: () => void;
  open: boolean;
  onClose: () => void;
};

export default function SidePanel({ model, tokenStats, onModelChange, onClear, open, onClose }: Props) {
  return (
    <div className={`side-panel${open ? " open" : ""}`}>
      <button className="side-close" onClick={onClose}>[cerrar]</button>
      <ModelSelector model={model} onModelChange={m => { onModelChange(m); onClose(); }} />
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
          [limpiar chat]
        </button>
      </div>
    </div>
  );
}