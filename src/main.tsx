import React from 'react';
import { createRoot } from 'react-dom/client';
import './styles/globals.css';
import { KanbanBoard } from './components/KanbanBoard/KanbanBoard';
import { sampleColumns, sampleTasks } from './data/sample';
const App = () => (
  <div className="p-6">
    <h1 className="text-2xl font-semibold mb-4">Kanban Board - Demo</h1>
    <KanbanBoard columns={sampleColumns} tasks={sampleTasks}
      onTaskMove={() => {}} onTaskCreate={() => {}} onTaskUpdate={() => {}} onTaskDelete={() => {}} />
  </div>
);
createRoot(document.getElementById('root')!).render(<App />);
