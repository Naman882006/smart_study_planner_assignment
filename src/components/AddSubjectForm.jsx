import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import './AddSubjectForm.css';

const PRESET_COLORS = [
    '#8b5cf6', // Purple
    '#3b82f6', // Blue
    '#10b981', // Emerald
    '#f59e0b', // Amber
    '#ef4444', // Red
    '#ec4899', // Pink
];

export function AddSubjectForm({ onAdd }) {
    const [title, setTitle] = useState('');
    const [color, setColor] = useState(PRESET_COLORS[0]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!title.trim()) return;

        onAdd(title.trim(), color);
        setTitle('');
        setColor(PRESET_COLORS[0]);
    };

    return (
        <div className="card add-subject-card">
            <h2 className="add-subject-title">Add New Subject</h2>
            <form onSubmit={handleSubmit} className="add-subject-form">
                <input
                    type="text"
                    placeholder="e.g., Mathematics, History..."
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="subject-input"
                />

                <div className="color-picker">
                    <span className="color-label">Color:</span>
                    <div className="color-options">
                        {PRESET_COLORS.map(c => (
                            <button
                                key={c}
                                type="button"
                                className={`color-btn ${color === c ? 'selected' : ''}`}
                                style={{ backgroundColor: c }}
                                onClick={() => setColor(c)}
                                aria-label={`Select color ${c}`}
                            />
                        ))}
                    </div>
                </div>

                <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={!title.trim()}
                >
                    <Plus size={18} />
                    <span>Create Subject</span>
                </button>
            </form>
        </div>
    );
}
