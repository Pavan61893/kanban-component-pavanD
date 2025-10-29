import React, { useCallback, useState } from 'react';
import { KanbanViewProps, KanbanColumn as ColType } from '../../types/kanban.types';
import { KanbanColumn } from './KanbanColumn';
import { useDragAndDrop } from '../../hooks/useDragAndDrop';

export const KanbanBoard: React.FC<KanbanViewProps> = ({ columns: initialColumns, tasks, onTaskMove }) => {
  const [columns, setColumns] = useState<ColType[]>(initialColumns);
  const { handleDragStart, handleDragOver, handleDrop } = useDragAndDrop();

  const onDrop = useCallback((result:any) => {
    const res = result;
    if (res) {
      onTaskMove(res.taskId, res.from, res.to, res.index);
      // local update: move id between columns
      setColumns(prev => {
        const copy = prev.map(c => ({...c}));
        const fromCol = copy.find(c=>c.id===res.from);
        const toCol = copy.find(c=>c.id===res.to);
        if (!fromCol || !toCol) return prev;
        const idx = fromCol.taskIds.indexOf(res.taskId);
        if (idx !== -1) fromCol.taskIds.splice(idx,1);
        toCol.taskIds.splice(res.index,0,res.taskId);
        return copy;
      });
    }
  }, [onTaskMove]);

  return (
    <div className="kanban-board overflow-x-auto flex gap-4 py-2">
      {columns.map(col => (
        <KanbanColumn key={col.id} column={col} tasks={col.taskIds.map(id=>tasks[id])}
          onDragStart={(id)=>handleDragStart(id, col.id)}
          onDragOver={(index)=>handleDragOver(col.id, index)}
          onDrop={()=>{
            const res = handleDrop();
            if (res) onDrop(res);
          }}
        />
      ))}
    </div>
  );
};
