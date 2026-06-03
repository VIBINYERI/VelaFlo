import { motion } from 'framer-motion'
import { useSettings } from '../store/useSettings'
import { useHabits } from '../store/useHabits'
import TimeBlock, { type TimeBlockData } from '../components/TimeBlock'

const blocks: TimeBlockData[] = [
  { id: '1', time: '8:00 AM', task: 'Morning Review', duration: '15 min', type: 'habit' },
  { id: '2', time: '9:00 AM', task: 'Deep Work — Feature Design', duration: '2 hr', type: 'deep' },
  { id: '3', time: '11:00 AM', task: 'Respond to Emails', duration: '30 min', type: 'other' },
  { id: '4', time: '12:00 PM', task: 'Lunch & Walk', duration: '1 hr', type: 'habit' },
  { id: '5', time: '1:30 PM', task: 'Code Review', duration: '45 min', type: 'other' },
  { id: '6', time: '3:00 PM', task: 'Deep Work — Writing', duration: '1 hr', type: 'deep' },
]

function greeting(name: string) {
  const h = new Date().getHours()
  const prefix = h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening'
  return `${prefix}, ${name}`
}

function todayLabel() {
  return new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })
}

export default function Dashboard() {
  const { name } = useSettings()
  const { habits, toggleToday } = useHabits()

  const focusScore = 68

  return (
    <div className="max-w-2xl mx-auto px-8 py-10">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mb-10"
      >
        <h1 className="font-display text-3xl font-bold text-[#F0EFF5]">{greeting(name)}</h1>
        <p className="text-[#8B8A99] text-sm mt-1">{todayLabel()}</p>
      </motion.div>

      <div className="flex gap-6 flex-col lg:flex-row">
        {/* Left — Schedule */}
        <div className="flex-1 min-w-0">
          <motion.h2
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-xs font-semibold uppercase tracking-widest text-[#4A4A5A] mb-5"
          >
            Today's Schedule
          </motion.h2>

          <div className="flex flex-col gap-3">
            {blocks.map((block, i) => (
              <TimeBlock key={block.id} block={block} index={i} />
            ))}
          </div>
        </div>

        {/* Right — Focus Score + Habits */}
        <div className="flex flex-col gap-6 w-full lg:w-60 flex-shrink-0">
          {/* Focus Score */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.4 }}
            className="p-5 rounded-xl bg-[#141418] border border-[#2A2A35]"
          >
            <p className="text-xs font-semibold uppercase tracking-widest text-[#4A4A5A] mb-4">Focus Score</p>
            <div className="flex flex-col items-center gap-3">
              <div className="relative flex items-center justify-center w-28 h-28">
                <svg className="-rotate-90" width="112" height="112" viewBox="0 0 112 112">
                  <circle cx="56" cy="56" r="44" fill="none" stroke="#1C1C23" strokeWidth="5" />
                  <circle
                    cx="56" cy="56" r="44"
                    fill="none"
                    stroke="#6C63FF"
                    strokeWidth="5"
                    strokeLinecap="round"
                    strokeDasharray={2 * Math.PI * 44}
                    strokeDashoffset={2 * Math.PI * 44 * (1 - focusScore / 100)}
                  />
                </svg>
                <span className="absolute font-display text-2xl font-bold text-[#F0EFF5]">{focusScore}%</span>
              </div>
              <p className="text-xs text-[#4A4A5A] text-center">4.2 hrs focused today</p>
            </div>
          </motion.div>

          {/* Habit Streaks */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.22, duration: 0.4 }}
            className="p-5 rounded-xl bg-[#141418] border border-[#2A2A35]"
          >
            <p className="text-xs font-semibold uppercase tracking-widest text-[#4A4A5A] mb-4">Daily Habits</p>
            <div className="flex flex-col gap-3">
              {habits.slice(0, 4).map((habit) => {
                const isDone = habit.lastCheckedDate === new Date().toISOString().slice(0, 10)
                return (
                  <div key={habit.id} className="flex items-center gap-3">
                    <button
                      onClick={() => toggleToday(habit.id)}
                      className={`flex-shrink-0 flex items-center justify-center w-5 h-5 rounded border-2 transition-all duration-200
                        ${isDone ? 'bg-[#00E5A0] border-[#00E5A0]' : 'border-[#2A2A35] hover:border-[#00E5A0]/50'}`}
                    >
                      {isDone && (
                        <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                          <path d="M1.5 5l2.5 2.5 4.5-4.5" stroke="#0D0D0F" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      )}
                    </button>
                    <span className="text-sm text-[#F0EFF5] flex-1 truncate">{habit.icon} {habit.name}</span>
                    <span className="text-xs font-mono text-[#00E5A0] flex-shrink-0">{habit.streak}d</span>
                  </div>
                )
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
