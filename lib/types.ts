export type Message = {
  role: "user" | "assistant";
  content: string;
  model?: string;
  tokens?: number;
};

// Registro de uso por modelo: timestamp (ms) + tokens totales de cada request.
export type TokenStats = Record<string, { t: number; n: number }[]>;
