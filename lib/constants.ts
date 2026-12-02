// Modelos de chat disponibles en GroqCloud (https://console.groq.com/docs/models).
export const MODELS = [
  "openai/gpt-oss-120b",
  "openai/gpt-oss-20b",
  "qwen/qwen3.8-27b",
];

// Límites del plan Free (https://console.groq.com/docs/rate-limits):
// TPM = tokens por minuto, TPD = tokens por día, RPM = requests por minuto.
export const MODEL_LIMITS: Record<string, { tpm: number; tpd: number; rpm: number }> = {
  "openai/gpt-oss-120b": { tpm: 8000, tpd: 200_000, rpm: 30 },
  "openai/gpt-oss-20b":  { tpm: 8000, tpd: 200_000, rpm: 30 },
  "qwen/qwen3.8-27b":    { tpm: 8000, tpd: 200_000, rpm: 30 },
};
