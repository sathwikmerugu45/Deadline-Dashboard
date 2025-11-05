
import React from 'react';
import { Task, TaskStatus } from '../types';
import { useCountdown } from '../hooks/useCountdown';
import { CheckIcon, TrashIcon } from './icons';

interface TaskCardProps {
  task: Task;
  onDelete: (id: string) => void;
  onComplete: (id: string) => void;
}

const CountdownDisplay: React.FC<{ targetDate: Date }> = ({ targetDate }) => {
    const timeLeft = useCountdown(targetDate);

    if (!timeLeft) {
        return <p className="text-sm text-gray-400">Time's up!</p>;
    }
    
    return (
        <div className="flex space-x-2 sm:space-x-4 text-center">
            <div>
                <p className="text-xl sm:text-2xl font-bold text-indigo-300">{String(timeLeft.days).padStart(2, '0')}</p>
                <p className="text-xs text-gray-400">Days</p>
            </div>
            <div>
                <p className="text-xl sm:text-2xl font-bold text-indigo-300">{String(timeLeft.hours).padStart(2, '0')}</p>
                <p className="text-xs text-gray-400">Hours</p>
            </div>
            <div>
                <p className="text-xl sm:text-2xl font-bold text-indigo-300">{String(timeLeft.minutes).padStart(2, '0')}</p>
                <p className="text-xs text-gray-400">Mins</p>
            </div>
            <div>
                <p className="text-xl sm:text-2xl font-bold text-indigo-300">{String(timeLeft.seconds).padStart(2, '0')}</p>
                <p className="text-xs text-gray-400">Secs</p>
            </div>
        </div>
    );
};

const TaskCard: React.FC<TaskCardProps> = ({ task, onDelete, onComplete }) => {
    const statusStyles = {
        [TaskStatus.Upcoming]: 'border-l-4 border-indigo-500',
        [TaskStatus.Overdue]: 'border-l-4 border-red-500',
        [TaskStatus.Completed]: 'border-l-4 border-green-500 opacity-60',
    };

  return (
    <div className={`bg-gray-800 p-4 rounded-lg shadow-md transition-all duration-300 hover:shadow-indigo-500/20 hover:scale-[1.02] ${statusStyles[task.status]}`}>
      <div className="flex justify-between items-start">
        <div>
          <h3 className={`font-semibold ${task.status === TaskStatus.Completed ? 'line-through text-gray-500' : 'text-white'}`}>{task.title}</h3>
          <p className="text-xs text-gray-400 mt-1">{task.deadline.toLocaleString()}</p>
        </div>
        {task.status !== TaskStatus.Completed && (
          <div className="flex space-x-2">
            <button onClick={() => onComplete(task.id)} className="text-green-400 hover:text-green-300 transition-colors" aria-label="Complete task"><CheckIcon /></button>
            <button onClick={() => onDelete(task.id)} className="text-red-400 hover:text-red-300 transition-colors" aria-label="Delete task"><TrashIcon /></button>
          </div>
        )}
      </div>
      <div className="mt-4">
        {task.status === TaskStatus.Upcoming && <CountdownDisplay targetDate={task.deadline} />}
        {task.status === TaskStatus.Overdue && <p className="text-red-400 font-semibold">This task is overdue.</p>}
        {task.status === TaskStatus.Completed && <p className="text-green-400 font-semibold">Completed!</p>}
      </div>
    </div>
  );
};

export default TaskCard;
