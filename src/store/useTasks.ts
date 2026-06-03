import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type TimeEstimate = '15min' | '30min' | '45min' | '1hr' | '2hr'
export type TaskGroup = 'today' | 'tomorrow' | 'week'

export interface Task {
  id: string
  name: string
  estimate: TimeEstimate
  group: TaskGroup
  completed: boolean
  aiEstimated: boolean
  createdAt: number
}

interface TaskStore {
  tasks: Task[]
  addTask: (name: string, estimate: TimeEstimate, group: TaskGroup) => void
  toggleTask: (id: string) => void
  deleteTask: (id: string) => void
}

export const useTasks = create<TaskStore>()(
  persist(
    (set) => ({
      tasks: [
        { id: '1', name: 'Morning planning', estimate: '15min', group: 'today', completed: false, aiEstimated: false, createdAt: Date.now() - 1000 },
        { id: '2', name: 'Deep work — feature design', estimate: '2hr', group: 'today', completed: false, aiEstimated: true, createdAt: Date.now() - 900 },
        { id: '3', name: 'Respond to emails', estimate: '30min', group: 'today', completed: true, aiEstimated: false, createdAt: Date.now() - 800 },
        { id: '4', name: 'Weekly review prep', estimate: '45min', group: 'tomorrow', completed: false, aiEstimated: true, createdAt: Date.now() - 700 },
        { id: '5', name: 'Refactor auth module', estimate: '1hr', group: 'week', completed: false, aiEstimated: false, createdAt: Date.now() - 600 },
      ],
      addTask: (name, estimate, group) =>
        set((s) => ({
          tasks: [
            ...s.tasks,
            {
              id: crypto.randomUUID(),
              name,
              estimate,
              group,
              completed: false,
              aiEstimated: false,
              createdAt: Date.now(),
            },
          ],
        })),
      toggleTask: (id) =>
        set((s) => ({
          tasks: s.tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)),
        })),
      deleteTask: (id) =>
        set((s) => ({ tasks: s.tasks.filter((t) => t.id !== id) })),
    }),
    { name: 'velaflo-tasks' }
  )
)
