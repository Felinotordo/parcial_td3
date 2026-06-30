export const MODELS = [
  "llama-3.3-70b-versatile",
  "llama-3.1-8b-instant",
  "qwen/qwen3-32b",
  "meta-llama/llama-prompt-guard-2-86m",
];

export const MODEL_LIMITS: Record<string, number> = {
  "llama-3.3-70b-versatile": 6000,
  "llama-3.1-8b-instant":    6000,
  "qwen/qwen3-32b":          6000,
  "meta-llama/llama-prompt-guard-2-86m":      5000,
};