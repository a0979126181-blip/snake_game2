import React from 'react';
import { Direction, Theme } from '../types';

interface MobileControlsProps {
  onDirectionChange: (dir: Direction) => void;
  theme: Theme;
}

export const MobileControls: React.FC<MobileControlsProps> = ({ onDirectionChange, theme }) => {
  const btnStyle = {
    backgroundColor: theme.accentColor,
    color: '#ffffff',
  };

  return (
    <div className="grid grid-cols-3 gap-2 mt-6 w-48 mx-auto sm:hidden">
      <div className="col-start-2">
        <button
          className="w-14 h-14 rounded-full shadow-lg flex items-center justify-center active:scale-90 transition-transform"
          style={btnStyle}
          onClick={() => onDirectionChange(Direction.UP)}
          aria-label="Up"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M14.707 12.707a1 1 0 01-1.414 0L10 9.414l-3.293 3.293a1 1 0 01-1.414-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 010 1.414z" clipRule="evenodd" />
          </svg>
        </button>
      </div>
      <div className="col-start-1 row-start-2">
        <button
          className="w-14 h-14 rounded-full shadow-lg flex items-center justify-center active:scale-90 transition-transform"
          style={btnStyle}
          onClick={() => onDirectionChange(Direction.LEFT)}
          aria-label="Left"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
          </svg>
        </button>
      </div>
      <div className="col-start-2 row-start-2">
        <button
          className="w-14 h-14 rounded-full shadow-lg flex items-center justify-center active:scale-90 transition-transform"
          style={btnStyle}
          onClick={() => onDirectionChange(Direction.DOWN)}
          aria-label="Down"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
          </svg>
        </button>
      </div>
      <div className="col-start-3 row-start-2">
        <button
          className="w-14 h-14 rounded-full shadow-lg flex items-center justify-center active:scale-90 transition-transform"
          style={btnStyle}
          onClick={() => onDirectionChange(Direction.RIGHT)}
          aria-label="Right"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
          </svg>
        </button>
      </div>
    </div>
  );
};