export type Message = {
  role: "user" | "assistant";
  content: string;
  model?: string;
  tokens?: number;
};

export type TokenStats = Record<string, number>;