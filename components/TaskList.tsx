
import React from 'react';
import { Task } from '../types';
import TaskCard from './TaskCard';

interface TaskListProps {
  title: string;
  tasks: Task[];
  onDelete: (id: string) => void;
  onComplete: (id: string) => void;
  isOverdue?: boolean;
}

const TaskList: React.FC<TaskListProps> = ({ title, tasks, onDelete, onComplete, isOverdue = false }) => {
  const sortedTasks = [...tasks].sort((a, b) => a.deadline.getTime() - b.deadline.getTime());

  const titleColorClass = isOverdue ? 'text-red-400' : 'text-gray-300';
  
  return (
    <div className="bg-gray-800/50 rounded-lg p-6 backdrop-blur-sm border border-gray-700/50">
      <h2 className={`text-2xl font-semibold mb-4 ${titleColorClass}`}>{title}</h2>
      <div className="space-y-4">
        {sortedTasks.length > 0 ? (
          sortedTasks.map(task => (
            <TaskCard
              key={task.id}
              task={task}
              onDelete={onDelete}
              onComplete={onComplete}
            />
          ))
        ) : (
          <p className="text-gray-500 italic">No tasks here.</p>
        )}
      </div>
    </div>
  );
};

export default TaskList;
