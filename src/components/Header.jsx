import React from 'react';
import { useTheme } from '../hooks/useTheme';
import { Sun, Moon, BookOpenCheck } from 'lucide-react';
import './Header.css';

export function Header() {
    const { theme, toggleTheme } = useTheme();

    return (
        <header className="header">
            <div className="header-container">
                <div className="logo">
                    <BookOpenCheck className="logo-icon" size={28} />
                    <h1>Study Planner</h1>
                </div>
                <button
                    className="btn-icon theme-toggle"
                    onClick={toggleTheme}
                    aria-label="Toggle theme"
                >
                    {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
                </button>
            </div>
        </header>
    );
}
