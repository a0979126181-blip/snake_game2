import React from 'react';
import { Theme, PRESET_THEMES } from '../types';

interface ThemeSelectorProps {
    currentTheme: Theme;
    onThemeChange: (theme: Theme) => void;
}

export const ThemeSelector: React.FC<ThemeSelectorProps> = ({ currentTheme, onThemeChange }) => {
    return (
        <div className="w-full max-w-md mt-6 p-4 rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm">
            <h3 className="text-sm font-semibold mb-3 uppercase tracking-wider opacity-80" style={{ color: currentTheme.textColor }}>
                主題選擇
            </h3>
            <div className="grid grid-cols-2 gap-2">
                {PRESET_THEMES.map((theme) => (
                    <button
                        key={theme.name}
                        onClick={() => onThemeChange(theme)}
                        className="p-3 rounded-lg border transition-all transform hover:scale-105 active:scale-95 text-left"
                        style={{
                            backgroundColor: theme.boardBackground,
                            borderColor: currentTheme.name === theme.name ? theme.accentColor : theme.borderColor,
                            borderWidth: currentTheme.name === theme.name ? '2px' : '1px',
                        }}
                    >
                        <div className="flex items-center gap-2 mb-1">
                            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: theme.snakeHead }} />
                            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: theme.food }} />
                        </div>
                        <p className="text-xs font-bold" style={{ color: theme.textColor }}>
                            {theme.name}
                        </p>
                    </button>
                ))}
            </div>
        </div>
    );
};
