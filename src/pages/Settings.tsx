import { motion } from 'framer-motion'
import { useSettings, type Chronotype, type SessionLength } from '../store/useSettings'

const sessionOptions: SessionLength[] = [25, 45, 60, 90]

export default function Settings() {
  const { name, chronotype, sessionLength, setName, setChronotype, setSessionLength } = useSettings()

  return (
    <div className="max-w-lg mx-auto px-8 py-10">
      <motion.h1
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="font-display text-3xl font-bold text-[#F0EFF5] mb-8"
      >
        Settings
      </motion.h1>

      <div className="flex flex-col gap-5">
        {/* Name */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="p-5 rounded-xl bg-[#141418] border border-[#2A2A35]"
        >
          <label className="block text-xs font-semibold uppercase tracking-widest text-[#4A4A5A] mb-3">
            Your Name
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter your name..."
            className="w-full px-4 py-2.5 rounded-xl bg-[#1C1C23] border border-[#2A2A35] text-[#F0EFF5] text-sm placeholder:text-[#4A4A5A] focus:outline-none focus:border-[#6C63FF]/50 transition-colors duration-200"
          />
          <p className="text-xs text-[#4A4A5A] mt-2">Shown in the dashboard greeting</p>
        </motion.div>

        {/* Chronotype */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="p-5 rounded-xl bg-[#141418] border border-[#2A2A35]"
        >
          <label className="block text-xs font-semibold uppercase tracking-widest text-[#4A4A5A] mb-3">
            Chronotype
          </label>
          <p className="text-xs text-[#8B8A99] mb-4">Affects when deep work blocks are scheduled</p>
          <div className="flex gap-2">
            {([['morning', '🌅 Morning Person'], ['night', '🌙 Night Owl']] as [Chronotype, string][]).map(([val, label]) => (
              <button
                key={val}
                onClick={() => setChronotype(val)}
                className={`flex-1 py-2.5 rounded-xl text-sm font-medium transition-all duration-200
                  ${chronotype === val
                    ? 'bg-[#6C63FF] text-white'
                    : 'bg-[#1C1C23] text-[#8B8A99] hover:text-[#F0EFF5] border border-[#2A2A35]'
                  }`}
              >
                {label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Session length */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="p-5 rounded-xl bg-[#141418] border border-[#2A2A35]"
        >
          <label className="block text-xs font-semibold uppercase tracking-widest text-[#4A4A5A] mb-3">
            Focus Session Length
          </label>
          <div className="grid grid-cols-4 gap-2">
            {sessionOptions.map((opt) => (
              <button
                key={opt}
                onClick={() => setSessionLength(opt)}
                className={`py-2.5 rounded-xl text-sm font-mono font-medium transition-all duration-200
                  ${sessionLength === opt
                    ? 'bg-[#6C63FF] text-white'
                    : 'bg-[#1C1C23] text-[#8B8A99] hover:text-[#F0EFF5] border border-[#2A2A35]'
                  }`}
              >
                {opt}m
              </button>
            ))}
          </div>
        </motion.div>

        {/* Dark mode notice */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="p-5 rounded-xl bg-[#141418] border border-[#2A2A35]"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-[#F0EFF5]">Dark Mode</p>
              <p className="text-xs text-[#4A4A5A] mt-0.5">Always on — designed for dark</p>
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#6C63FF]/10 text-[#6C63FF] text-xs font-medium">
              Active
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
