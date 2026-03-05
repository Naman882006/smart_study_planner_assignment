import React from 'react';
import { useStore } from './hooks/useStore';
import { Header } from './components/Header';
import { AddSubjectForm } from './components/AddSubjectForm';
import { SubjectCard } from './components/SubjectCard';

function App() {
  const {
    subjects,
    tasks,
    addSubject,
    deleteSubject,
    addTask,
    toggleTaskCompleted,
    deleteTask
  } = useStore();

  return (
    <div className="app-wrapper">
      <Header />

      <main className="container">
        <AddSubjectForm onAdd={addSubject} />

        <div className="subjects-grid">
          {subjects.length === 0 ? (
            <div className="empty-dashboard card">
              <p>Welcome to Study Planner!</p>
              <p className="subtitle">Add a subject above to get started.</p>
            </div>
          ) : (
            subjects.map(subject => (
              <SubjectCard
                key={subject.id}
                subject={subject}
                tasks={tasks.filter(t => t.subjectId === subject.id)}
                onAddTask={addTask}
                onToggleTask={toggleTaskCompleted}
                onDeleteTask={deleteTask}
                onDeleteSubject={deleteSubject}
              />
            ))
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
