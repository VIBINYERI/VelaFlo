import { motion } from 'framer-motion'
import { Play } from 'lucide-react'
import { useNavigate } from 'react-router-dom'

export interface TimeBlockData {
  id: string
  time: string
  task: string
  duration: string
  type: 'deep' | 'habit' | 'other'
}

interface Props {
  block: TimeBlockData
  index: number
}

const borderColor = {
  deep: '#6C63FF',
  habit: '#00E5A0',
  other: '#2A2A35',
}

const labelColor = {
  deep: 'text-[#6C63FF]',
  habit: 'text-[#00E5A0]',
  other: 'text-[#8B8A99]',
}

const labelText = {
  deep: 'Deep Work',
  habit: 'Habit',
  other: 'Task',
}

export default function TimeBlock({ block, index }: Props) {
  const navigate = useNavigate()

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.06, ease: [0.23, 1, 0.32, 1] }}
      className="flex items-center gap-4 group"
    >
      <div className="text-right w-20 flex-shrink-0">
        <span className="text-xs font-mono text-[#4A4A5A]">{block.time}</span>
      </div>

      <div className="w-px h-12 bg-[#2A2A35] flex-shrink-0 relative">
        <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[#2A2A35] border border-[#4A4A5A]" />
      </div>

      <div
        className="flex-1 flex items-center justify-between px-4 py-3 rounded-xl bg-[#141418] border border-[#2A2A35] hover:border-[#3A3A45] transition-all duration-200"
        style={{ borderLeftColor: borderColor[block.type], borderLeftWidth: '3px' }}
      >
        <div className="flex flex-col gap-0.5">
          <span className="text-sm font-medium text-[#F0EFF5]">{block.task}</span>
          <div className="flex items-center gap-2">
            <span className={`text-xs font-medium ${labelColor[block.type]}`}>{labelText[block.type]}</span>
            <span className="text-xs text-[#4A4A5A]">·</span>
            <span className="text-xs text-[#4A4A5A]">{block.duration}</span>
          </div>
        </div>

        <button
          onClick={() => navigate('/focus', { state: { task: block.task, duration: block.duration } })}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#6C63FF]/10 text-[#6C63FF] text-xs font-medium hover:bg-[#6C63FF]/20 transition-all duration-200 opacity-0 group-hover:opacity-100"
        >
          <Play size={11} fill="currentColor" />
          Start
        </button>
      </div>
    </motion.div>
  )
}
