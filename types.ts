export enum ViewState {
  HOME = 'HOME',
  LEARN = 'LEARN',
  CONVERTER = 'CONVERTER',
  GAMES = 'GAMES',
  TUTOR = 'TUTOR'
}

export enum NumberSystem {
  BINARY = 2,
  OCTAL = 8,
  DECIMAL = 10,
  HEXADECIMAL = 16
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

export interface GameStats {
  score: number;
  streak: number;
  bestScore: number;
}