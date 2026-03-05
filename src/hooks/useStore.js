import { useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';

const STORAGE_KEY = 'study_planner_data';

const initialData = {
    subjects: [],
    tasks: []
};

export function useStore() {
    const [data, setData] = useState(() => {
        try {
            const stored = localStorage.getItem(STORAGE_KEY);
            return stored ? JSON.parse(stored) : initialData;
        } catch (error) {
            console.error('Failed to load data from localStorage', error);
            return initialData;
        }
    });

    useEffect(() => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    }, [data]);

    const addSubject = (title, colorHex = '#8b5cf6') => {
        const newSubject = {
            id: uuidv4(),
            title,
            color: colorHex,
            createdAt: new Date().toISOString()
        };
        setData(prev => ({ ...prev, subjects: [...prev.subjects, newSubject] }));
    };

    const deleteSubject = (subjectId) => {
        setData(prev => ({
            subjects: prev.subjects.filter(s => s.id !== subjectId),
            tasks: prev.tasks.filter(t => t.subjectId !== subjectId)
        }));
    };

    const addTask = (subjectId, title, deadline) => {
        const newTask = {
            id: uuidv4(),
            subjectId,
            title,
            deadline,
            completed: false,
            createdAt: new Date().toISOString()
        };
        setData(prev => ({ ...prev, tasks: [...prev.tasks, newTask] }));
    };

    const toggleTaskCompleted = (taskId) => {
        setData(prev => ({
            ...prev,
            tasks: prev.tasks.map(t =>
                t.id === taskId ? { ...t, completed: !t.completed } : t
            )
        }));
    };

    const deleteTask = (taskId) => {
        setData(prev => ({
            ...prev,
            tasks: prev.tasks.filter(t => t.id !== taskId)
        }));
    };

    return {
        subjects: data.subjects,
        tasks: data.tasks,
        addSubject,
        deleteSubject,
        addTask,
        toggleTaskCompleted,
        deleteTask
    };
}
