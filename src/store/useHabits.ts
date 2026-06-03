import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export interface Habit {
  id: string
  name: string
  icon: string
  streak: number
  // array of 7 booleans: index 0 = 6 days ago, index 6 = today
  weekLog: boolean[]
  lastCheckedDate: string | null
}

interface HabitStore {
  habits: Habit[]
  addHabit: (name: string, icon: string) => void
  toggleToday: (id: string) => void
  deleteHabit: (id: string) => void
}

const today = () => new Date().toISOString().slice(0, 10)

export const useHabits = create<HabitStore>()(
  persist(
    (set) => ({
      habits: [
        { id: '1', name: 'Morning Review', icon: '🌅', streak: 7, weekLog: [true, true, true, false, true, true, true], lastCheckedDate: today() },
        { id: '2', name: 'Exercise', icon: '💪', streak: 4, weekLog: [true, false, true, true, true, true, false], lastCheckedDate: null },
        { id: '3', name: 'Read', icon: '📖', streak: 12, weekLog: [true, true, false, true, true, true, true], lastCheckedDate: today() },
        { id: '4', name: 'Meditate', icon: '🧘', streak: 3, weekLog: [false, false, false, true, true, true, false], lastCheckedDate: null },
        { id: '5', name: 'Journal', icon: '✍️', streak: 2, weekLog: [true, false, false, false, true, true, false], lastCheckedDate: null },
      ],
      addHabit: (name, icon) =>
        set((s) => ({
          habits: [
            ...s.habits,
            {
              id: crypto.randomUUID(),
              name,
              icon,
              streak: 0,
              weekLog: [false, false, false, false, false, false, false],
              lastCheckedDate: null,
            },
          ],
        })),
      toggleToday: (id) =>
        set((s) => ({
          habits: s.habits.map((h) => {
            if (h.id !== id) return h
            const alreadyDone = h.lastCheckedDate === today()
            const newLog = [...h.weekLog]
            newLog[6] = !alreadyDone
            return {
              ...h,
              weekLog: newLog,
              streak: alreadyDone ? Math.max(0, h.streak - 1) : h.streak + 1,
              lastCheckedDate: alreadyDone ? null : today(),
            }
          }),
        })),
      deleteHabit: (id) =>
        set((s) => ({ habits: s.habits.filter((h) => h.id !== id) })),
    }),
    { name: 'velaflo-habits' }
  )
)
