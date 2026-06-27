export const MODELS = [
  "llama-3.3-70b-versatile",
  "llama-3.1-8b-instant",
  "gemma2-9b-it",
  "mixtral-8x7b-32768",
];

export const MODEL_LIMITS: Record<string, number> = {
  "llama-3.3-70b-versatile": 6000,
  "llama-3.1-8b-instant":    6000,
  "gemma2-9b-it":            6000,
  "mixtral-8x7b-32768":      5000,
};