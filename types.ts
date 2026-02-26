export interface Coordinate {
  x: number;
  y: number;
}

export enum Direction {
  UP = 'UP',
  DOWN = 'DOWN',
  LEFT = 'LEFT',
  RIGHT = 'RIGHT',
}

export enum GameStatus {
  IDLE = 'IDLE',
  PLAYING = 'PLAYING',
  PAUSED = 'PAUSED',
  GAME_OVER = 'GAME_OVER',
}

export interface Theme {
  name: string;
  boardBackground: string;
  snakeHead: string;
  snakeBody: string;
  food: string;
  borderColor: string;
  textColor: string;
  accentColor: string;
}

export const DEFAULT_THEME: Theme = {
  name: "Classic Retro",
  boardBackground: "#1a1a1a",
  snakeHead: "#4ade80",
  snakeBody: "#22c55e",
  food: "#ef4444",
  borderColor: "#404040",
  textColor: "#e5e5e5",
  accentColor: "#22c55e"
};

export const CYBERPUNK_THEME: Theme = {
  name: "Cyberpunk Neon",
  boardBackground: "#0a0a1a",
  snakeHead: "#ff00ff",
  snakeBody: "#cc00cc",
  food: "#00ffff",
  borderColor: "#ff00ff",
  textColor: "#00ffff",
  accentColor: "#ff00ff"
};

export const OCEAN_THEME: Theme = {
  name: "Deep Ocean",
  boardBackground: "#001a33",
  snakeHead: "#00bfff",
  snakeBody: "#0099cc",
  food: "#ff6b35",
  borderColor: "#004d80",
  textColor: "#e0f7ff",
  accentColor: "#00bfff"
};

export const FOREST_THEME: Theme = {
  name: "Mystic Forest",
  boardBackground: "#0d1f0d",
  snakeHead: "#7cfc00",
  snakeBody: "#32cd32",
  food: "#ff4500",
  borderColor: "#2d5016",
  textColor: "#d4f1d4",
  accentColor: "#7cfc00"
};

export const CANDY_THEME: Theme = {
  name: "Candy Kingdom",
  boardBackground: "#ffe6f0",
  snakeHead: "#ff1493",
  snakeBody: "#ff69b4",
  food: "#ffd700",
  borderColor: "#ff1493",
  textColor: "#8b008b",
  accentColor: "#ff1493"
};

export const MATRIX_THEME: Theme = {
  name: "Matrix Code",
  boardBackground: "#000000",
  snakeHead: "#00ff00",
  snakeBody: "#00cc00",
  food: "#ffffff",
  borderColor: "#003300",
  textColor: "#00ff00",
  accentColor: "#00ff00"
};

export const SUNSET_THEME: Theme = {
  name: "Sunset Vibes",
  boardBackground: "#1a0a2e",
  snakeHead: "#ff6b6b",
  snakeBody: "#ee5a6f",
  food: "#ffd93d",
  borderColor: "#6a2c70",
  textColor: "#f4e4c1",
  accentColor: "#ff6b6b"
};

export const PRESET_THEMES: Theme[] = [
  DEFAULT_THEME,
  CYBERPUNK_THEME,
  OCEAN_THEME,
  FOREST_THEME,
  CANDY_THEME,
  MATRIX_THEME,
  SUNSET_THEME
];