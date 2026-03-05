import React from 'react';
import { Calendar, Trash2, CheckCircle2, Circle } from 'lucide-react';
import './TaskItem.css';

export function TaskItem({ task, onToggle, onDelete }) {
    const isPastDue = new Date(task.deadline) < new Date() && !task.completed;

    return (
        <div className={`task-item ${task.completed ? 'completed' : ''}`}>
            <button
                className="task-toggle"
                onClick={() => onToggle(task.id)}
                aria-label={task.completed ? "Mark uncompleted" : "Mark completed"}
            >
                {task.completed ? (
                    <CheckCircle2 className="icon-completed" size={20} />
                ) : (
                    <Circle className="icon-pending" size={20} />
                )}
            </button>

            <div className="task-content">
                <span className="task-title">{task.title}</span>
                {task.deadline && (
                    <div className={`task-deadline ${isPastDue ? 'past-due' : ''}`}>
                        <Calendar size={12} />
                        <span>{new Date(task.deadline).toLocaleDateString(undefined, {
                            month: 'short',
                            day: 'numeric'
                        })}</span>
                    </div>
                )}
            </div>

            <button
                className="btn-icon task-delete"
                onClick={() => onDelete(task.id)}
                aria-label="Delete task"
                title="Delete Task"
            >
                <Trash2 size={16} />
            </button>
        </div>
    );
}
