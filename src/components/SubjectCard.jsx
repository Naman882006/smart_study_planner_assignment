import React from 'react';
import { Trash2, BookOpen } from 'lucide-react';
import { ProgressBar } from './ProgressBar';
import { TaskItem } from './TaskItem';
import { AddTaskForm } from './AddTaskForm';
import './SubjectCard.css';

export function SubjectCard({ subject, tasks, onAddTask, onToggleTask, onDeleteTask, onDeleteSubject }) {
    const completedTasks = tasks.filter(t => t.completed).length;

    return (
        <div className="card subject-card" style={{ borderTopColor: subject.color, borderTopWidth: '4px' }}>
            <div className="subject-header">
                <div className="subject-title-group">
                    <BookOpen className="subject-icon" size={20} style={{ color: subject.color }} />
                    <h2 className="subject-title">{subject.title}</h2>
                </div>
                <button
                    className="btn-icon subject-delete"
                    onClick={() => onDeleteSubject(subject.id)}
                    aria-label="Delete subject"
                    title="Delete Subject"
                >
                    <Trash2 size={18} />
                </button>
            </div>

            <ProgressBar total={tasks.length} completed={completedTasks} color={subject.color} />

            <div className="tasks-container">
                {tasks.length === 0 ? (
                    <p className="empty-state">No tasks yet.</p>
                ) : (
                    tasks.map(task => (
                        <TaskItem
                            key={task.id}
                            task={task}
                            onToggle={onToggleTask}
                            onDelete={onDeleteTask}
                        />
                    ))
                )}
            </div>

            <AddTaskForm onAdd={(title, deadline) => onAddTask(subject.id, title, deadline)} />
        </div>
    );
}
