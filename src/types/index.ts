export interface User {
  name: string;
  email: string;
}

export interface CaptionOptions {
  description: string;
  style: "aesthetic" | "lucu" | "motivasi" | "formal" | "romantic" | "santai";
  length: "pendek" | "sedang" | "panjang";
  language: "indonesia" | "english";
  hashtag: boolean;
  emoji: boolean;
}

export interface CaptionResult {
  caption: string;
  hashtags: string;
  style: string;
}

export interface HistoryItem {
  id: number;
  caption: string;
  hashtags: string;
  style: string;
  date: string;
  favorite: boolean;
}

export interface AuthContextType {
  user: User | null;
  login: (userData: User) => void;
  logout: () => void;
}