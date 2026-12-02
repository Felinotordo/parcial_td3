"use client";
import { useEffect, useState } from "react";
import { MODELS, MODEL_LIMITS } from "@/lib/constants";
import { TokenStats } from "@/lib/types";

type Props = {
  tokenStats: TokenStats;
};

const MINUTE = 60_000;
const DAY = 24 * 60 * MINUTE;

const sumSince = (log: { t: number; n: number }[], now: number, window: number) =>
  log.filter(e => now - e.t < window).reduce((s, e) => s + e.n, 0);

function Bar({ label, used, limit }: { label: string; used: number; limit: number }) {
  const pct = Math.min((used / limit) * 100, 100);
  return (
    <div style={{ marginBottom: 6 }}>
      <div style={{ fontSize: 11, color: "#888", marginBottom: 4 }}>
        {used.toLocaleString("en-US")} / {limit.toLocaleString("en-US")} {label}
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
}

export default function TokenStatsPanel({ tokenStats }: Props) {
  // Reloj para que la ventana de 60 s se vacíe sola.
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div>
      <div style={{ color: "#4af", fontSize: 10, marginBottom: 12 }}>[session tokens]</div>
      {MODELS.map(m => {
        const log    = tokenStats[m] ?? [];
        const limits = MODEL_LIMITS[m];
        const tpm    = sumSince(log, now, MINUTE);
        const tpd    = sumSince(log, now, DAY);
        return (
          <div key={m} style={{ marginBottom: 14 }}>
            <div style={{ fontSize: 10, color: log.length > 0 ? "#fa4" : "#333", marginBottom: 4 }}>
              {m}
            </div>
            <Bar label="tpm (last min)" used={tpm} limit={limits.tpm} />
            <Bar label="tpd (24 h)" used={tpd} limit={limits.tpd} />
          </div>
        );
      })}
      <div style={{ fontSize: 10, color: "#333", marginTop: 4 }}>
        // tpm = tokens per minute (rolling 60 s window)<br />
        // tpd = tokens per day (24 h window)<br />
        // groq free-plan limits; usage is from this session only
      </div>
    </div>
  );
}
