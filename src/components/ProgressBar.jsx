import React from 'react';
import './ProgressBar.css';

export function ProgressBar({ total, completed, color = 'var(--color-primary)' }) {
    const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);

    return (
        <div className="progress-container">
            <div className="progress-header">
                <span className="progress-text">Progress</span>
                <span className="progress-percentage">{percentage}%</span>
            </div>
            <div className="progress-bar-bg">
                <div
                    className="progress-bar-fill"
                    style={{
                        width: `${percentage}%`,
                        backgroundColor: color
                    }}
                />
            </div>
        </div>
    );
}
