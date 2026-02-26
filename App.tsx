import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Coordinate, Direction, GameStatus, Theme, DEFAULT_THEME } from './types';
import { ThemeSelector } from './components/ThemeSelector';
import { MobileControls } from './components/MobileControls';

// Game Constants
const BOARD_SIZE = 20;
const INITIAL_SPEED = 150;
const SPEED_INCREMENT = 2;
const MIN_SPEED = 60;

const App: React.FC = () => {
  // State
  const [snake, setSnake] = useState<Coordinate[]>([{ x: 10, y: 10 }]);
  const [food, setFood] = useState<Coordinate>({ x: 15, y: 15 });
  const [direction, setDirection] = useState<Direction>(Direction.RIGHT);
  const [status, setStatus] = useState<GameStatus>(GameStatus.IDLE);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [speed, setSpeed] = useState(INITIAL_SPEED);
  const [theme, setTheme] = useState<Theme>(DEFAULT_THEME);

  // Refs for mutable state accessible in event listeners/intervals without triggering re-renders
  const directionRef = useRef<Direction>(Direction.RIGHT);
  const nextDirectionRef = useRef<Direction>(Direction.RIGHT);
  const gameLoopRef = useRef<number | null>(null);

  // -- Helpers --

  const generateFood = useCallback((currentSnake: Coordinate[]): Coordinate => {
    let newFood: Coordinate;
    let isOnSnake: boolean;
    do {
      newFood = {
        x: Math.floor(Math.random() * BOARD_SIZE),
        y: Math.floor(Math.random() * BOARD_SIZE),
      };
      // eslint-disable-next-line no-loop-func
      isOnSnake = currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y);
    } while (isOnSnake);
    return newFood;
  }, []);

  const resetGame = useCallback(() => {
    setSnake([{ x: 10, y: 10 }]);
    setFood(generateFood([{ x: 10, y: 10 }]));
    setDirection(Direction.RIGHT);
    directionRef.current = Direction.RIGHT;
    nextDirectionRef.current = Direction.RIGHT;
    setScore(0);
    setSpeed(INITIAL_SPEED);
    setStatus(GameStatus.PLAYING);
  }, [generateFood]);

  const handleGameOver = useCallback(() => {
    setStatus(GameStatus.GAME_OVER);
    if (score > highScore) {
      setHighScore(score);
      localStorage.setItem('gemini-snake-highscore', score.toString());
    }
  }, [score, highScore]);

  // -- Game Logic --

  const moveSnake = useCallback(() => {
    setSnake((prevSnake) => {
      const head = prevSnake[0];
      const currentDir = nextDirectionRef.current;
      directionRef.current = currentDir; // Commit the direction for this tick

      const newHead = { ...head };

      switch (currentDir) {
        case Direction.UP: newHead.y -= 1; break;
        case Direction.DOWN: newHead.y += 1; break;
        case Direction.LEFT: newHead.x -= 1; break;
        case Direction.RIGHT: newHead.x += 1; break;
      }

      // Check Walls
      if (
        newHead.x < 0 ||
        newHead.x >= BOARD_SIZE ||
        newHead.y < 0 ||
        newHead.y >= BOARD_SIZE
      ) {
        handleGameOver();
        return prevSnake;
      }

      // Check Self Collision
      if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
        handleGameOver();
        return prevSnake;
      }

      const newSnake = [newHead, ...prevSnake];

      // Check Food
      if (newHead.x === food.x && newHead.y === food.y) {
        setScore(s => s + 10);
        setSpeed(s => Math.max(MIN_SPEED, s - SPEED_INCREMENT));
        setFood(generateFood(newSnake));
        // Don't pop tail, so it grows
      } else {
        newSnake.pop(); // Remove tail
      }

      return newSnake;
    });
  }, [food, generateFood, handleGameOver]);

  // -- Input Handling --

  const changeDirection = useCallback((newDir: Direction) => {
    const currentDir = directionRef.current;

    // Prevent 180 degree turns
    const isOpposite =
      (newDir === Direction.UP && currentDir === Direction.DOWN) ||
      (newDir === Direction.DOWN && currentDir === Direction.UP) ||
      (newDir === Direction.LEFT && currentDir === Direction.RIGHT) ||
      (newDir === Direction.RIGHT && currentDir === Direction.LEFT);

    if (!isOpposite) {
      nextDirectionRef.current = newDir;
      setDirection(newDir); // Update UI state
    }
  }, []);

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (status !== GameStatus.PLAYING) {
      if ((e.key === 'Enter' || e.key === ' ') && status !== GameStatus.PLAYING) {
        resetGame();
      }
      return;
    }

    switch (e.key) {
      case 'ArrowUp':
      case 'w':
      case 'W':
        changeDirection(Direction.UP);
        break;
      case 'ArrowDown':
      case 's':
      case 'S':
        changeDirection(Direction.DOWN);
        break;
      case 'ArrowLeft':
      case 'a':
      case 'A':
        changeDirection(Direction.LEFT);
        break;
      case 'ArrowRight':
      case 'd':
      case 'D':
        changeDirection(Direction.RIGHT);
        break;
      case 'Escape':
      case 'p':
        setStatus(prev => prev === GameStatus.PAUSED ? GameStatus.PLAYING : GameStatus.PAUSED);
        break;
    }
  }, [status, changeDirection, resetGame]);

  // -- Effects --

  // Load Highscore
  useEffect(() => {
    const saved = localStorage.getItem('gemini-snake-highscore');
    if (saved) setHighScore(parseInt(saved, 10));
  }, []);

  // Keyboard Listener
  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  // Game Loop
  useEffect(() => {
    if (status === GameStatus.PLAYING) {
      gameLoopRef.current = window.setInterval(moveSnake, speed);
    } else {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    }
    return () => {
      if (gameLoopRef.current) clearInterval(gameLoopRef.current);
    };
  }, [status, speed, moveSnake]);

  // -- Render Helpers --

  // We use CSS variables to apply the dynamic theme cleanly via Tailwind arbitrary values
  const containerStyle = {
    '--theme-bg': theme.boardBackground,
    '--theme-head': theme.snakeHead,
    '--theme-body': theme.snakeBody,
    '--theme-food': theme.food,
    '--theme-border': theme.borderColor,
    '--theme-text': theme.textColor,
    '--theme-accent': theme.accentColor,
  } as React.CSSProperties;

  return (
    <div
      className="min-h-screen w-full flex flex-col items-center justify-center p-4 transition-colors duration-500 bg-neutral-900"
      style={{ backgroundColor: '#000000' }} // Outer background always dark
    >
      <div
        className="w-full max-w-2xl flex flex-col items-center transition-colors duration-500"
        style={containerStyle}
      >

        {/* Header */}
        <div className="w-full flex justify-between items-end mb-4 px-2">
          <div>
            <h1 className="text-3xl font-bold tracking-tight" style={{ color: theme.textColor }}>
              {theme.name}
            </h1>
            <p className="text-sm opacity-60" style={{ color: theme.textColor }}>
              Score: {score} | High: {highScore}
            </p>
          </div>
          <div className="text-right">
            <button
              onClick={() => setStatus(prev => prev === GameStatus.PAUSED ? GameStatus.PLAYING : GameStatus.PAUSED)}
              className="px-3 py-1 text-xs font-bold uppercase tracking-widest rounded border transition-all"
              style={{ color: theme.accentColor, borderColor: theme.accentColor, opacity: status === GameStatus.IDLE || status === GameStatus.GAME_OVER ? 0 : 1 }}
              disabled={status === GameStatus.IDLE || status === GameStatus.GAME_OVER}
            >
              {status === GameStatus.PAUSED ? "Resume" : "Pause"}
            </button>
          </div>
        </div>

        {/* Game Board Container */}
        <div
          className="relative rounded-xl shadow-2xl overflow-hidden transition-all duration-300"
          style={{
            boxShadow: `0 0 40px -10px ${theme.accentColor}40`,
            border: `2px solid ${theme.borderColor}`
          }}
        >
          {/* The Grid */}
          <div
            className="grid transition-colors duration-300"
            style={{
              gridTemplateColumns: `repeat(${BOARD_SIZE}, 1fr)`,
              gridTemplateRows: `repeat(${BOARD_SIZE}, 1fr)`,
              width: 'min(90vw, 500px)',
              height: 'min(90vw, 500px)',
              backgroundColor: theme.boardBackground
            }}
          >
            {Array.from({ length: BOARD_SIZE * BOARD_SIZE }).map((_, index) => {
              const x = index % BOARD_SIZE;
              const y = Math.floor(index / BOARD_SIZE);

              const isHead = snake[0].x === x && snake[0].y === y;
              const isBody = snake.some((s, i) => i !== 0 && s.x === x && s.y === y);
              const isFood = food.x === x && food.y === y;

              let cellStyle = {};
              if (isHead) cellStyle = { backgroundColor: theme.snakeHead, borderRadius: '4px' };
              else if (isBody) cellStyle = { backgroundColor: theme.snakeBody, borderRadius: '2px', transform: 'scale(0.9)' };
              else if (isFood) cellStyle = { backgroundColor: theme.food, borderRadius: '50%', transform: 'scale(0.7)' };

              return (
                <div
                  key={`${x}-${y}`}
                  className="w-full h-full transition-all duration-100"
                  style={cellStyle}
                />
              );
            })}
          </div>

          {/* Overlays */}
          {status === GameStatus.IDLE && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 backdrop-blur-sm z-10 text-center p-6">
              <h2 className="text-4xl font-black text-white mb-2 drop-shadow-md">SNAKE</h2>
              <p className="text-gray-300 mb-6 text-sm">Use Arrow Keys or WASD to move.</p>
              <button
                onClick={resetGame}
                className="px-8 py-3 rounded-full font-bold text-white shadow-lg transform hover:scale-105 transition-all"
                style={{ backgroundColor: theme.accentColor }}
              >
                START GAME
              </button>
            </div>
          )}

          {status === GameStatus.GAME_OVER && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/70 backdrop-blur-md z-10 text-center p-6">
              <h2 className="text-3xl font-black text-white mb-1">GAME OVER</h2>
              <p className="text-xl font-bold mb-6" style={{ color: theme.snakeHead }}>Score: {score}</p>
              <button
                onClick={resetGame}
                className="px-8 py-3 rounded-full font-bold text-white shadow-lg transform hover:scale-105 transition-all"
                style={{ backgroundColor: theme.accentColor }}
              >
                TRY AGAIN
              </button>
            </div>
          )}

          {status === GameStatus.PAUSED && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm z-10">
              <h2 className="text-2xl font-bold text-white tracking-widest">PAUSED</h2>
            </div>
          )}
        </div>

        <MobileControls onDirectionChange={changeDirection} theme={theme} />

        <ThemeSelector currentTheme={theme} onThemeChange={setTheme} />

      </div>
    </div>
  );
};

export default App;