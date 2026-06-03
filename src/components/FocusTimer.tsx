import { useState, useEffect, useRef } from 'react'
import { Play, Pause, Square } from 'lucide-react'

interface Props {
  initialSeconds: number
  onEnd: () => void
  onRunningChange?: (running: boolean) => void
  onReset?: () => void
}

function fmt(s: number) {
  const m = Math.floor(s / 60).toString().padStart(2, '0')
  const sec = (s % 60).toString().padStart(2, '0')
  return `${m}:${sec}`
}

const RADIUS = 96
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

export default function FocusTimer({ initialSeconds, onEnd, onRunningChange, onReset }: Props) {
  const [remaining, setRemaining] = useState(initialSeconds)
  const [running, setRunning] = useState(false)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  useEffect(() => {
    setRemaining(initialSeconds)
    setRunning(false)
  }, [initialSeconds])

  useEffect(() => {
    onRunningChange?.(running)
    if (running) {
      intervalRef.current = setInterval(() => {
        setRemaining((r) => {
          if (r <= 1) {
            clearInterval(intervalRef.current!)
            setRunning(false)
            onEnd()
            return 0
          }
          return r - 1
        })
      }, 1000)
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
    return () => { if (intervalRef.current) clearInterval(intervalRef.current) }
  }, [running]) // eslint-disable-line react-hooks/exhaustive-deps

  function handleReset() {
    setRunning(false)
    setRemaining(initialSeconds)
    onReset?.()
  }

  const progress = 1 - remaining / initialSeconds
  const strokeDashoffset = CIRCUMFERENCE * (1 - progress)

  return (
    <div className="flex flex-col items-center gap-7">
      {/* Ring + timer */}
      <div className={`relative flex items-center justify-center w-64 h-64 rounded-full ${running ? 'timer-glow' : ''}`}>
        <svg
          className="absolute inset-0 -rotate-90"
          width="256" height="256"
          viewBox="0 0 256 256"
        >
          {/* Track */}
          <circle cx="128" cy="128" r={RADIUS} fill="none" stroke="#1C1C23" strokeWidth="3" />
          {/* Progress arc */}
          <circle
            cx="128" cy="128" r={RADIUS}
            fill="none"
            stroke="#6C63FF"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray={CIRCUMFERENCE}
            strokeDashoffset={strokeDashoffset}
            style={{
              transition: 'stroke-dashoffset 1s linear',
              filter: 'drop-shadow(0 0 6px #6C63FF66)',
            }}
          />
        </svg>
        <span className="font-mono text-5xl font-semibold text-[#F0EFF5] tracking-tight select-none">
          {fmt(remaining)}
        </span>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => setRunning((r) => !r)}
          className="flex items-center gap-2 pl-4 pr-5 py-2.5 rounded-xl bg-[#6C63FF] text-white font-medium text-sm hover:bg-[#5a52e8] transition-all duration-200 active:scale-95"
        >
          {running ? <Pause size={15} /> : <Play size={15} fill="white" />}
          {running ? 'Pause' : 'Start'}
        </button>
        <button
          onClick={handleReset}
          className="flex items-center justify-center w-10 h-10 rounded-xl border border-[#2A2A35] text-[#8B8A99] hover:border-[#FF4D6D] hover:text-[#FF4D6D] transition-all duration-200"
        >
          <Square size={14} />
        </button>
      </div>
    </div>
  )
}
