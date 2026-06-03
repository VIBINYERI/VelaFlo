import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type Chronotype = 'morning' | 'night'
export type SessionLength = 25 | 45 | 60 | 90

interface SettingsStore {
  name: string
  chronotype: Chronotype
  sessionLength: SessionLength
  darkMode: boolean
  setName: (name: string) => void
  setChronotype: (c: Chronotype) => void
  setSessionLength: (l: SessionLength) => void
  setDarkMode: (v: boolean) => void
}

export const useSettings = create<SettingsStore>()(
  persist(
    (set) => ({
      name: 'there',
      chronotype: 'morning',
      sessionLength: 45,
      darkMode: true,
      setName: (name) => set({ name }),
      setChronotype: (chronotype) => set({ chronotype }),
      setSessionLength: (sessionLength) => set({ sessionLength }),
      setDarkMode: (darkMode) => set({ darkMode }),
    }),
    { name: 'velaflo-settings' }
  )
)
