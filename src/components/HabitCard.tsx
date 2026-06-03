import { motion } from 'framer-motion'
import { Trash2 } from 'lucide-react'
import type { Habit } from '../store/useHabits'

interface Props {
  habit: Habit
  index: number
  onToggle: () => void
  onDelete: () => void
}

const today = () => new Date().toISOString().slice(0, 10)

export default function HabitCard({ habit, index, onToggle, onDelete }: Props) {
  const isDoneToday = habit.lastCheckedDate === today()

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.06, ease: [0.23, 1, 0.32, 1] }}
      className="relative flex flex-col gap-4 p-4 rounded-xl bg-[#141418] border border-[#2A2A35] hover:border-[#3A3A45] transition-all duration-200 group"
    >
      <button
        onClick={onDelete}
        className="absolute top-3 right-3 text-[#4A4A5A] hover:text-[#FF4D6D] opacity-0 group-hover:opacity-100 transition-all duration-200"
      >
        <Trash2 size={13} />
      </button>

      <div className="flex items-center gap-3">
        <span className="text-2xl">{habit.icon}</span>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-[#F0EFF5] truncate">{habit.name}</p>
          <p className="text-xs text-[#4A4A5A]">daily habit</p>
        </div>
        <button
          onClick={onToggle}
          className={`flex items-center justify-center w-7 h-7 rounded-lg border-2 transition-all duration-200 flex-shrink-0
            ${isDoneToday
              ? 'bg-[#00E5A0] border-[#00E5A0] text-[#0D0D0F]'
              : 'border-[#2A2A35] hover:border-[#00E5A0]/50'
            }`}
        >
          {isDoneToday && (
            <motion.svg
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 400, damping: 20 }}
              width="12" height="12" viewBox="0 0 12 12" fill="none"
            >
              <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </motion.svg>
          )}
        </button>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex flex-col">
          <span className="text-2xl font-display font-bold text-[#F0EFF5]">{habit.streak}</span>
          <span className="text-xs text-[#4A4A5A]">day streak</span>
        </div>

        <div className="flex gap-1">
          {habit.weekLog.map((done, i) => {
            const isToday = i === 6
            return (
              <div
                key={i}
                className={`w-5 h-5 rounded-sm transition-all duration-200
                  ${done
                    ? isToday
                      ? 'bg-[#00E5A0]'
                      : 'bg-[#00E5A0]/40'
                    : 'bg-[#1C1C23]'
                  }
                  ${isToday ? 'ring-1 ring-[#00E5A0]/50' : ''}`}
              />
            )
          })}
        </div>
      </div>
    </motion.div>
  )
}
