import { useCallback, useState } from 'react';

export const useDragAndDrop = () => {
  const [dragged, setDragged] = useState<{id:string, from:string} | null>(null);
  const [over, setOver] = useState<{columnId:string, index:number} | null>(null);

  const handleDragStart = useCallback((id: string, fromColumn: string) => {
    setDragged({id, from: fromColumn});
  }, []);

  const handleDragOver = useCallback((columnId: string, index: number) => {
    setOver({columnId, index});
  }, []);

  const handleDrop = useCallback(() => {
    const d = dragged;
    const o = over;
    setDragged(null);
    setOver(null);
    if (d && o) {
      return { taskId: d.id, from: d.from, to: o.columnId, index: o.index };
    }
    return null;
  }, [dragged, over]);

  const handleDragEnd = useCallback(() => {
    setDragged(null);
    setOver(null);
  }, []);

  return { dragged, over, handleDragStart, handleDragOver, handleDrop, handleDragEnd };
};
