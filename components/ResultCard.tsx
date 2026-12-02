const CONF_PCT: Record<string, number> = {
  high: 85, alto: 85, medium: 60, medio: 60, low: 35, bajo: 35,
};

// Extrae "RECOMMENDATION: FIR|IIR" y el nivel de confianza del formato obligatorio del prompt.
export function parseResult(text: string) {
  if (typeof text !== "string") return null;
  const rec = text.match(/(?:RECOMMENDATION|RECOMENDACI[ÓO]N)[^A-Za-z]*(FIR|IIR)\b/i);
  if (!rec) return null;
  const conf = text.match(/(?:CONFIDENCE LEVEL|NIVEL DE CONFIANZA)[^A-Za-z]*(high|medium|low|alto|medio|bajo)[^\n]*?(\d{1,3})\s*%/i)
    ?? text.match(/(?:CONFIDENCE LEVEL|NIVEL DE CONFIANZA)[^A-Za-z]*(high|medium|low|alto|medio|bajo)/i);
  const level = conf?.[1].toLowerCase();
  const pct = conf?.[2] ? Math.min(Number(conf[2]), 100) : level ? CONF_PCT[level] : undefined;
  return { type: rec[1].toUpperCase() as "FIR" | "IIR", level, pct };
}

export default function ResultCard({ text }: { text: string }) {
  const r = parseResult(text);
  if (!r) return null;
  const color = r.type === "FIR" ? "#4af" : "#fa4";
  return (
    <div style={{
      display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap",
      border: `1px solid ${color}`, background: "#0d1218", padding: "12px 16px",
    }}>
      <div style={{ fontSize: 34, fontWeight: 700, color, letterSpacing: 2, lineHeight: 1 }}>{r.type}</div>
      <div style={{ flex: 1, minWidth: 140 }}>
        <div style={{ fontSize: 10, color: "#888", marginBottom: 6 }}>
          // confidence{r.level ? `: ${r.level}` : ""}{r.pct !== undefined ? ` · ${r.pct}%` : ""}
        </div>
        {r.pct !== undefined && (
          <div style={{ background: "#1a1a1a", height: 5, width: "100%" }}>
            <div style={{
              height: 5, width: `${r.pct}%`, transition: "width 0.4s",
              background: r.pct >= 75 ? "#4f4" : r.pct >= 50 ? "#fa4" : "#f44",
            }} />
          </div>
        )}
      </div>
    </div>
  );
}
