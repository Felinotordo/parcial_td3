import { MODELS, MODEL_LIMITS } from "@/lib/constants";
import { TokenStats } from "@/lib/types";

type Props = {
  tokenStats: TokenStats;
};

export default function TokenStatsPanel({ tokenStats }: Props) {
  return (
    <div>
      <div style={{ color: "#4af", fontSize: 10, marginBottom: 12 }}>[tokens sesión]</div>
      {MODELS.map(m => {
        const used  = tokenStats[m] ?? 0;
        const limit = MODEL_LIMITS[m];
        const pct   = Math.min((used / limit) * 100, 100);
        return (
          <div key={m} style={{ marginBottom: 14 }}>
            <div style={{ fontSize: 10, color: used > 0 ? "#fa4" : "#333", marginBottom: 4 }}>
              {m.split("-").slice(0, 2).join("-")}
            </div>
            <div style={{ fontSize: 11, color: "#888", marginBottom: 4 }}>
              {used.toLocaleString()} / {limit.toLocaleString()} tpm
            </div>
            <div style={{ background: "#1a1a1a", height: 3, width: "100%" }}>
              <div style={{
                height: 3,
                width: `${pct}%`,
                background: pct > 80 ? "#f44" : pct > 50 ? "#fa4" : "#4f4",
                transition: "width 0.3s",
              }} />
            </div>
          </div>
        );
      })}
      <div style={{ fontSize: 10, color: "#333", marginTop: 4 }}>
        // tpm = tokens por minuto<br />
        // se resetea cada ~60s en groq
      </div>
    </div>
  );
}