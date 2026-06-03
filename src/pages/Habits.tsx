import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, X } from 'lucide-react'
import { useHabits } from '../store/useHabits'
import HabitCard from '../components/HabitCard'

const EMOJI_OPTIONS = ['🌅', '💪', '📖', '🧘', '✍️', '🏃', '💧', '🎯', '🎸', '🍎', '💤', '🧠', '🌿', '🎨', '💻']

export default function Habits() {
  const { habits, addHabit, toggleToday, deleteHabit } = useHabits()
  const [showModal, setShowModal] = useState(false)
  const [newName, setNewName] = useState('')
  const [newIcon, setNewIcon] = useState('🎯')

  function handleAdd() {
    if (!newName.trim()) return
    addHabit(newName.trim(), newIcon)
    setNewName('')
    setNewIcon('🎯')
    setShowModal(false)
  }

  return (
    <div className="max-w-2xl mx-auto px-8 py-10">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between mb-8"
      >
        <h1 className="font-display text-3xl font-bold text-[#F0EFF5]">Habits</h1>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#6C63FF] text-white text-sm font-medium hover:bg-[#5a52e8] transition-all duration-200 active:scale-95"
        >
          <Plus size={15} />
          Add Habit
        </button>
      </motion.div>

      {/* Weekday labels */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="flex justify-end mb-4 pr-1"
      >
        <div className="flex gap-1 text-xs text-[#4A4A5A]">
          {['6d', '5d', '4d', '3d', '2d', 'Yst', 'Tdy'].map((d) => (
            <div key={d} className="w-5 text-center text-[10px]">{d}</div>
          ))}
        </div>
      </motion.div>

      <div className="grid grid-cols-2 gap-3">
        <AnimatePresence>
          {habits.map((habit, i) => (
            <HabitCard
              key={habit.id}
              habit={habit}
              index={i}
              onToggle={() => toggleToday(habit.id)}
              onDelete={() => deleteHabit(habit.id)}
            />
          ))}
        </AnimatePresence>
      </div>

      {habits.length === 0 && (
        <div className="col-span-2 text-center py-16 text-[#4A4A5A] text-sm">
          No habits yet. Add your first one.
        </div>
      )}

      {/* Add habit modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
            onClick={() => setShowModal(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 8 }}
              transition={{ type: 'spring', stiffness: 300, damping: 26 }}
              className="w-full max-w-sm bg-[#1C1C23] border border-[#2A2A35] rounded-2xl p-6 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between mb-5">
                <h2 className="font-display text-lg font-bold text-[#F0EFF5]">New Habit</h2>
                <button onClick={() => setShowModal(false)} className="text-[#4A4A5A] hover:text-[#F0EFF5] transition-colors">
                  <X size={18} />
                </button>
              </div>

              <input
                type="text"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
                placeholder="Habit name..."
                autoFocus
                className="w-full px-4 py-2.5 rounded-xl bg-[#141418] border border-[#2A2A35] text-[#F0EFF5] text-sm placeholder:text-[#4A4A5A] focus:outline-none focus:border-[#6C63FF]/50 transition-colors duration-200 mb-4"
              />

              <p className="text-xs text-[#4A4A5A] mb-2">Pick an icon</p>
              <div className="grid grid-cols-5 gap-2 mb-6">
                {EMOJI_OPTIONS.map((emoji) => (
                  <button
                    key={emoji}
                    onClick={() => setNewIcon(emoji)}
                    className={`text-xl py-2 rounded-lg transition-all duration-150
                      ${newIcon === emoji ? 'bg-[#6C63FF]/20 ring-1 ring-[#6C63FF]' : 'hover:bg-[#2A2A35]'}`}
                  >
                    {emoji}
                  </button>
                ))}
              </div>

              <button
                onClick={handleAdd}
                disabled={!newName.trim()}
                className="w-full py-2.5 rounded-xl bg-[#6C63FF] text-white font-medium text-sm hover:bg-[#5a52e8] transition-all duration-200 active:scale-95 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                Add Habit
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
