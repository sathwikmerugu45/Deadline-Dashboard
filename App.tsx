
import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { Task, TaskStatus } from './types';
import Header from './components/Header';
import TaskList from './components/TaskList';
import TaskForm from './components/TaskForm';
import GeminiInsight from './components/GeminiInsight';
import { PlusIcon } from './components/icons';
import { getMotivationalInsight } from './services/geminiService';

const App: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isFormVisible, setIsFormVisible] = useState<boolean>(false);
  const [geminiInsight, setGeminiInsight] = useState<string>('');
  const [isGeminiLoading, setIsGeminiLoading] = useState<boolean>(false);

  useEffect(() => {
    try {
      const storedTasks = localStorage.getItem('tasks');
      if (storedTasks) {
        const parsedTasks: Task[] = JSON.parse(storedTasks).map((task: any) => ({
          ...task,
          deadline: new Date(task.deadline),
        }));
        setTasks(parsedTasks);
      }
    } catch (error) {
      console.error("Failed to load tasks from localStorage", error);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('tasks', JSON.stringify(tasks));
    } catch (error) {
      console.error("Failed to save tasks to localStorage", error);
    }
  }, [tasks]);

  useEffect(() => {
    const interval = setInterval(() => {
      setTasks(prevTasks =>
        prevTasks.map(task => {
          if (task.status === TaskStatus.Upcoming && task.deadline < new Date()) {
            return { ...task, status: TaskStatus.Overdue };
          }
          return task;
        })
      );
    }, 60000); // Check for overdue tasks every minute

    return () => clearInterval(interval);
  }, []);

  const fetchInsight = useCallback(async (currentTasks: Task[]) => {
    if (currentTasks.filter(t => t.status !== TaskStatus.Completed).length === 0) {
      setGeminiInsight('All tasks completed! Great job. Time to relax or plan your next goals.');
      return;
    }
    setIsGeminiLoading(true);
    try {
      const insight = await getMotivationalInsight(currentTasks);
      setGeminiInsight(insight);
    } catch (error) {
      console.error("Failed to fetch Gemini insight:", error);
      setGeminiInsight("Could not fetch a productivity tip right now. Just keep going!");
    } finally {
      setIsGeminiLoading(false);
    }
  }, []);


  useEffect(() => {
    if (tasks.length > 0) {
      fetchInsight(tasks);
    }
  }, [tasks.length, fetchInsight]);


  const handleAddTask = (task: Omit<Task, 'id' | 'status'>) => {
    const newTask: Task = {
      ...task,
      id: crypto.randomUUID(),
      status: task.deadline < new Date() ? TaskStatus.Overdue : TaskStatus.Upcoming,
    };
    const updatedTasks = [...tasks, newTask];
    setTasks(updatedTasks);
    setIsFormVisible(false);
    fetchInsight(updatedTasks);
  };

  const handleDeleteTask = (taskId: string) => {
    const updatedTasks = tasks.filter(task => task.id !== taskId)
    setTasks(updatedTasks);
    fetchInsight(updatedTasks);
  };

  const handleCompleteTask = (taskId: string) => {
    const updatedTasks = tasks.map(task =>
        task.id === taskId ? { ...task, status: TaskStatus.Completed } : task
      );
    setTasks(updatedTasks);
     fetchInsight(updatedTasks);
  };

  const { upcomingTasks, overdueTasks, completedTasks } = useMemo(() => {
    return tasks.reduce(
      (acc, task) => {
        if (task.status === TaskStatus.Completed) {
          acc.completedTasks.push(task);
        } else if (task.status === TaskStatus.Overdue) {
          acc.overdueTasks.push(task);
        } else {
          acc.upcomingTasks.push(task);
        }
        return acc;
      },
      { upcomingTasks: [] as Task[], overdueTasks: [] as Task[], completedTasks: [] as Task[] }
    );
  }, [tasks]);

  return (
    <div className="min-h-screen bg-gray-900 text-white font-sans p-4 sm:p-6 lg:p-8">
      <div className="max-w-7xl mx-auto">
        <Header />
        <main className="mt-8">
          <GeminiInsight insight={geminiInsight} isLoading={isGeminiLoading} />
          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <TaskList
              title="Upcoming"
              tasks={upcomingTasks}
              onDelete={handleDeleteTask}
              onComplete={handleCompleteTask}
            />
            <TaskList
              title="Overdue"
              tasks={overdueTasks}
              onDelete={handleDeleteTask}
              onComplete={handleCompleteTask}
              isOverdue
            />
            <TaskList
              title="Completed"
              tasks={completedTasks}
              onDelete={handleDeleteTask}
              onComplete={handleCompleteTask}
            />
          </div>
        </main>
      </div>
      <button
        onClick={() => setIsFormVisible(true)}
        className="fixed bottom-8 right-8 bg-indigo-600 hover:bg-indigo-700 text-white rounded-full p-4 shadow-lg transition-transform transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-indigo-500"
        aria-label="Add new task"
      >
        <PlusIcon />
      </button>
      {isFormVisible && (
        <TaskForm
          onAddTask={handleAddTask}
          onClose={() => setIsFormVisible(false)}
        />
      )}
    </div>
  );
};

export default App;
