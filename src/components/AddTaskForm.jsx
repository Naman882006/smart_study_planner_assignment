import React, { useState } from 'react';
import { Plus } from 'lucide-react';
import './AddTaskForm.css';

export function AddTaskForm({ onAdd }) {
    const [title, setTitle] = useState('');
    const [deadline, setDeadline] = useState('');
    const [isExpanded, setIsExpanded] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!title.trim()) return;

        onAdd(title.trim(), deadline || null);
        setTitle('');
        setDeadline('');
        setIsExpanded(false);
    };

    if (!isExpanded) {
        return (
            <button
                className="add-task-trigger"
                onClick={() => setIsExpanded(true)}
            >
                <Plus size={16} />
                <span>Add a task</span>
            </button>
        );
    }

    return (
        <form className="add-task-form" onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="What needs to be done?"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                autoFocus
                className="task-input"
            />
            <div className="form-actions">
                <input
                    type="date"
                    value={deadline}
                    onChange={(e) => setDeadline(e.target.value)}
                    className="date-input"
                />
                <div className="btn-group">
                    <button
                        type="button"
                        className="btn btn-cancel"
                        onClick={() => setIsExpanded(false)}
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        className="btn btn-primary btn-sm"
                        disabled={!title.trim()}
                    >
                        Add
                    </button>
                </div>
            </div>
        </form>
    );
}
