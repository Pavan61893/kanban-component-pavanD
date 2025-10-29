import React from 'react';
import { KanbanColumn as ColumnType, KanbanTask } from '../../types/kanban.types';
import { KanbanCard } from './KanbanCard';

export const KanbanColumn: React.FC<{
  column: ColumnType;
  tasks: KanbanTask[];
  onDragStart: (taskId:string)=>void;
  onDragOver: (index:number)=>void;
  onDrop: ()=>void;
}> = ({ column, tasks, onDragStart, onDragOver, onDrop }) => {

  const handleDragOver = (e: React.DragEvent, index:number) => {
    e.preventDefault();
    onDragOver(index);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    onDrop();
  };

  return (
    <div role="region" aria-label={`${column.title} column. ${tasks.length} tasks.`}
      className="min-w-[280px] max-w-[320px] bg-neutral-100 rounded-xl p-3 flex flex-col"
      onDragOver={(e)=>handleDragOver(e, tasks.length)}
      onDrop={handleDrop}
    >
      <div className="sticky top-0 bg-neutral-100 z-10 mb-2">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold">{column.title}</h3>
          <span className="text-sm text-neutral-600">{tasks.length}</span>
        </div>
      </div>

      <div className="flex flex-col gap-3 mt-2">
        {tasks.length === 0 && <div className="text-sm text-neutral-500">No tasks</div>}
        {tasks.map((task, idx) => (
          <div key={task.id}
            onDragOver={(e)=>handleDragOver(e, idx)}
            onDrop={handleDrop}
          >
            <KanbanCard task={task} onDragStart={()=>onDragStart(task.id)} />
          </div>
        ))}
      </div>
      <button className="mt-3 p-2 bg-white rounded text-sm">+ Add task</button>
    </div>
  );
};
