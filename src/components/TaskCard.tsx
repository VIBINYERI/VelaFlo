import { motion } from 'framer-motion'
import { Trash2, Sparkles } from 'lucide-react'
import type { Task } from '../store/useTasks'

interface Props {
  task: Task
  index: number
  onToggle: () => void
  onDelete: () => void
}

export default function TaskCard({ task, index, onToggle, onDelete }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -16 }}
      transition={{ duration: 0.3, delay: index * 0.04, ease: [0.23, 1, 0.32, 1] }}
      className="flex items-center gap-3 px-4 py-3 rounded-xl bg-[#141418] border border-[#2A2A35] hover:border-[#3A3A45] transition-all duration-200 group"
    >
      <button
        onClick={onToggle}
        className={`flex-shrink-0 flex items-center justify-center w-5 h-5 rounded border-2 transition-all duration-200
          ${task.completed
            ? 'bg-[#6C63FF] border-[#6C63FF]'
            : 'border-[#2A2A35] hover:border-[#6C63FF]/50'
          }`}
      >
        {task.completed && (
          <motion.svg
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 400, damping: 20 }}
            width="10" height="10" viewBox="0 0 10 10" fill="none"
          >
            <path d="M1.5 5l2.5 2.5 4.5-4.5" stroke="white" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </motion.svg>
        )}
      </button>

      <span className={`flex-1 text-sm transition-all duration-200 ${task.completed ? 'line-through text-[#4A4A5A]' : 'text-[#F0EFF5]'}`}>
        {task.name}
      </span>

      <div className="flex items-center gap-2 flex-shrink-0">
        {task.aiEstimated && (
          <span className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#6C63FF]/10 text-[#6C63FF] text-xs">
            <Sparkles size={9} />
            AI
          </span>
        )}
        <span className="px-2 py-0.5 rounded-full bg-[#1C1C23] text-[#8B8A99] text-xs font-mono">
          {task.estimate}
        </span>
        <button
          onClick={onDelete}
          className="text-[#4A4A5A] hover:text-[#FF4D6D] opacity-0 group-hover:opacity-100 transition-all duration-200"
        >
          <Trash2 size={13} />
        </button>
      </div>
    </motion.div>
  )
}
