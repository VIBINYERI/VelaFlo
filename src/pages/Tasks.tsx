import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus } from 'lucide-react'
import { useTasks, type TimeEstimate, type TaskGroup } from '../store/useTasks'
import TaskCard from '../components/TaskCard'

const estimates: TimeEstimate[] = ['15min', '30min', '45min', '1hr', '2hr']
const groups: { value: TaskGroup; label: string }[] = [
  { value: 'today', label: 'Today' },
  { value: 'tomorrow', label: 'Tomorrow' },
  { value: 'week', label: 'This Week' },
]

export default function Tasks() {
  const { tasks, addTask, toggleTask, deleteTask } = useTasks()
  const [name, setName] = useState('')
  const [estimate, setEstimate] = useState<TimeEstimate>('30min')
  const [group, setGroup] = useState<TaskGroup>('today')

  function handleAdd(e: React.FormEvent) {
    e.preventDefault()
    if (!name.trim()) return
    addTask(name.trim(), estimate, group)
    setName('')
  }

  return (
    <div className="max-w-2xl mx-auto px-8 py-10">
      <motion.h1
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="font-display text-3xl font-bold text-[#F0EFF5] mb-8"
      >
        Tasks
      </motion.h1>

      {/* Add task form */}
      <motion.form
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
        onSubmit={handleAdd}
        className="flex gap-2 mb-10"
      >
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Add a task..."
          className="flex-1 px-4 py-2.5 rounded-xl bg-[#141418] border border-[#2A2A35] text-[#F0EFF5] text-sm placeholder:text-[#4A4A5A] focus:outline-none focus:border-[#6C63FF]/50 transition-colors duration-200"
        />
        <select
          value={estimate}
          onChange={(e) => setEstimate(e.target.value as TimeEstimate)}
          className="px-3 py-2.5 rounded-xl bg-[#141418] border border-[#2A2A35] text-[#8B8A99] text-sm focus:outline-none focus:border-[#6C63FF]/50 transition-colors duration-200 appearance-none cursor-pointer"
        >
          {estimates.map((e) => <option key={e} value={e}>{e}</option>)}
        </select>
        <select
          value={group}
          onChange={(e) => setGroup(e.target.value as TaskGroup)}
          className="px-3 py-2.5 rounded-xl bg-[#141418] border border-[#2A2A35] text-[#8B8A99] text-sm focus:outline-none focus:border-[#6C63FF]/50 transition-colors duration-200 appearance-none cursor-pointer"
        >
          {groups.map((g) => <option key={g.value} value={g.value}>{g.label}</option>)}
        </select>
        <button
          type="submit"
          className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#6C63FF] text-white text-sm font-medium hover:bg-[#5a52e8] transition-all duration-200 active:scale-95 flex-shrink-0"
        >
          <Plus size={15} />
          Add
        </button>
      </motion.form>

      {/* Task groups */}
      {groups.map(({ value, label }, gi) => {
        const groupTasks = tasks.filter((t) => t.group === value)
        if (groupTasks.length === 0) return null
        return (
          <motion.div
            key={value}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + gi * 0.05 }}
            className="mb-8"
          >
            <div className="flex items-center gap-3 mb-3">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#4A4A5A]">{label}</p>
              <span className="px-1.5 py-0.5 rounded-full bg-[#1C1C23] text-[#4A4A5A] text-xs">
                {groupTasks.filter((t) => !t.completed).length}
              </span>
            </div>
            <div className="flex flex-col gap-2">
              <AnimatePresence>
                {groupTasks.map((task, i) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    index={i}
                    onToggle={() => toggleTask(task.id)}
                    onDelete={() => deleteTask(task.id)}
                  />
                ))}
              </AnimatePresence>
            </div>
          </motion.div>
        )
      })}

      {tasks.length === 0 && (
        <div className="text-center py-16 text-[#4A4A5A] text-sm">
          No tasks yet. Add one above.
        </div>
      )}
    </div>
  )
}
