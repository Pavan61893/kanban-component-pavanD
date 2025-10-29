import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { KanbanBoard } from './KanbanBoard';
import { sampleColumns, sampleTasks } from '../../data/sample';

const meta: Meta<typeof KanbanBoard> = {
  title: 'Kanban/KanbanBoard',
  component: KanbanBoard,
};
export default meta;
type Story = StoryObj<typeof KanbanBoard>;

export const Default: Story = {
  args: {
    columns: sampleColumns,
    tasks: sampleTasks,
    onTaskMove: ()=>{},
    onTaskCreate: ()=>{},
    onTaskUpdate: ()=>{},
    onTaskDelete: ()=>{}
  }
};

export const Empty: Story = {
  args: {
    columns: sampleColumns.map(c=>({...c, taskIds:[] })),
    tasks: {}
  }
};

export const LargeDataset: Story = {
  args: {
    columns: sampleColumns,
    tasks: (() => {
      const tasks = {...sampleTasks};
      for(let i=6;i<=40;i++){
        const id = 'task-'+i;
        tasks[id]={
          id,
          title: 'Bulk task '+i,
          status: i%2===0 ? 'todo' : 'in-progress',
          createdAt: new Date()
        } as any;
        sampleColumns[i%4].taskIds.push(id);
      }
      return tasks;
    })()
  }
};

export const MobileView: Story = {
  parameters: { viewport: { defaultViewport: 'mobile1' } },
  args: Default.args
};

export const Interactive: Story = {
  args: Default.args
};
