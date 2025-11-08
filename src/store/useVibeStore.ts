import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type Mood = 'stressed' | 'motivated' | 'tired';
export type Priority = 'low' | 'medium' | 'high';

export interface Task {
  id: string;
  title: string;
  dueDate?: string;
  priority: Priority;
  mood: Mood;
  completed: boolean;
  createdAt: string;
}

interface VibeStore {
  currentMood: Mood;
  tasks: Task[];
  setMood: (mood: Mood) => void;
  addTask: (task: Omit<Task, 'id' | 'createdAt'>) => void;
  toggleTask: (id: string) => void;
  deleteTask: (id: string) => void;
  getTasksByFilter: (filter: 'today' | 'week' | 'completed') => Task[];
}

export const useVibeStore = create<VibeStore>()(
  persist(
    (set, get) => ({
      currentMood: 'motivated',
      tasks: [],
      
      setMood: (mood) => set({ currentMood: mood }),
      
      addTask: (task) => set((state) => ({
        tasks: [...state.tasks, {
          ...task,
          id: crypto.randomUUID(),
          createdAt: new Date().toISOString(),
        }],
        currentMood: task.mood,
      })),
      
      toggleTask: (id) => set((state) => ({
        tasks: state.tasks.map((task) =>
          task.id === id ? { ...task, completed: !task.completed } : task
        ),
      })),
      
      deleteTask: (id) => set((state) => ({
        tasks: state.tasks.filter((task) => task.id !== id),
      })),
      
      getTasksByFilter: (filter) => {
        const tasks = get().tasks;
        const now = new Date();
        const today = now.toISOString().split('T')[0];
        const weekEnd = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
        
        switch (filter) {
          case 'today':
            return tasks.filter((task) => task.dueDate === today && !task.completed);
          case 'week':
            return tasks.filter((task) => 
              task.dueDate && task.dueDate <= weekEnd && !task.completed
            );
          case 'completed':
            return tasks.filter((task) => task.completed);
          default:
            return tasks;
        }
      },
    }),
    {
      name: 'vibe-storage',
    }
  )
);
