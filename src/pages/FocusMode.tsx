import { useState, useEffect, useRef } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft, Plus, X, CheckCircle } from 'lucide-react'
import FocusTimer from '../components/FocusTimer'
import { useSettings } from '../store/useSettings'

interface AppEntry {
  id: string
  name: string
  icon: string
}

const PRESET_APPS: AppEntry[] = [
  { id: 'chrome',    name: 'Chrome',     icon: '🌐' },
  { id: 'safari',    name: 'Safari',     icon: '🧭' },
  { id: 'firefox',   name: 'Firefox',    icon: '🦊' },
  { id: 'twitter',   name: 'Twitter/X',  icon: '✖️' },
  { id: 'instagram', name: 'Instagram',  icon: '📸' },
  { id: 'tiktok',    name: 'TikTok',     icon: '🎵' },
  { id: 'youtube',   name: 'YouTube',    icon: '▶️' },
  { id: 'slack',     name: 'Slack',      icon: '💬' },
  { id: 'discord',   name: 'Discord',    icon: '🎮' },
  { id: 'reddit',    name: 'Reddit',     icon: '🤖' },
  { id: 'whatsapp',  name: 'WhatsApp',   icon: '📱' },
  { id: 'messages',  name: 'Messages',   icon: '🗨️' },
]

function syncSession(isRunning: boolean, apps: AppEntry[]) {
  const data = { isRunning, blockedApps: apps.map((a) => a.name) }
  localStorage.setItem('velaflo_session', JSON.stringify(data))
  window.dispatchEvent(new CustomEvent('velaflo-session-update', { detail: data }))
}

function parseDuration(duration: string, sessionLength: number): number {
  if (!duration) return sessionLength * 60
  const m = duration.match(/(\d+)\s*(hr|min)/)
  if (!m) return sessionLength * 60
  const val = parseInt(m[1])
  return m[2] === 'hr' ? val * 3600 : val * 60
}

function fmtMinutes(seconds: number) {
  const m = Math.round(seconds / 60)
  return m === 1 ? '1 minute' : `${m} minutes`
}

// ─── Completion screen ───────────────────────────────────────────────────────

interface CompletionData {
  elapsedSeconds: number
  distractions: number
}

function CompletionScreen({ data, onBack }: { data: CompletionData; onBack: () => void }) {
  const hasDistractions = data.distractions > 0
  const times = data.distractions === 1 ? 'time' : 'times'

  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen overflow-hidden bg-[#0D0D0F]">
      <svg className="fixed inset-0 w-full h-full pointer-events-none z-0 opacity-[0.045]" aria-hidden="true">
        <filter id="grain-c">
          <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#grain-c)" />
      </svg>
      <div className="radial-pulse absolute inset-0 pointer-events-none z-0"
        style={{ background: 'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(0,229,160,0.12) 0%, transparent 70%)' }} />

      <div className="relative z-10 flex flex-col items-center gap-7 px-8 text-center max-w-sm">
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 260, damping: 18, delay: 0.05 }}
        >
          <CheckCircle size={72} color="#00E5A0" strokeWidth={1.5} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.45 }}
          className="flex flex-col gap-3"
        >
          <h1 className="font-display text-4xl font-bold text-[#F0EFF5]">Session complete</h1>
          <p className="text-[#8B8A99] text-base leading-relaxed">
            {hasDistractions
              ? <>You left the tab <span className="text-[#FF4D6D]">{data.distractions} {times}</span> — keep working on it</>
              : <>You stayed focused for <span className="text-[#00E5A0]">{fmtMinutes(data.elapsedSeconds)}</span></>
            }
          </p>
        </motion.div>

        <motion.button
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.4 }}
          onClick={onBack}
          className="px-6 py-3 rounded-xl bg-[#6C63FF] text-white font-medium text-sm hover:bg-[#5a52e8] transition-all duration-200 active:scale-95"
        >
          Back to dashboard
        </motion.button>
      </div>
    </div>
  )
}

// ─── Main component ───────────────────────────────────────────────────────────

export default function FocusMode() {
  const navigate = useNavigate()
  const location = useLocation()
  const { sessionLength } = useSettings()

  const task = (location.state as { task?: string; duration?: string } | null)?.task ?? 'Focus Session'
  const duration = (location.state as { task?: string; duration?: string } | null)?.duration ?? ''
  const seconds = parseDuration(duration, sessionLength)

  // Session state
  const [blockedApps, setBlockedApps]     = useState<AppEntry[]>([])
  const [isRunning, setIsRunning]         = useState(false)
  const [showPicker, setShowPicker]       = useState(false)

  // Lockdown state
  const [showWarning, setShowWarning]     = useState(false)
  const [warningInput, setWarningInput]   = useState('')
  const [, setDistractionCount] = useState(0)
  const [toast, setToast]                 = useState<string | null>(null)

  // Completion state
  const [isComplete, setIsComplete]       = useState(false)
  const [completionData, setCompletionData] = useState<CompletionData | null>(null)

  // Stable refs (used inside event listeners to avoid stale closures)
  const isRunningRef        = useRef(false)
  const distractionCountRef = useRef(0)
  const sessionStartRef     = useRef<number | null>(null)
  const hasHistoryGuard     = useRef(false)
  const toastTimerRef       = useRef<ReturnType<typeof setTimeout> | null>(null)
  const blockedAppsRef      = useRef<AppEntry[]>([])

  // Keep refs in sync with state
  isRunningRef.current     = isRunning
  blockedAppsRef.current   = blockedApps

  // Toast helper — captured via ref so event listeners can call it
  const showToastRef = useRef((_msg: string, _ms?: number) => {})
  showToastRef.current = (msg: string, ms = 2000) => {
    setToast(msg)
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current)
    toastTimerRef.current = setTimeout(() => setToast(null), ms)
  }

  // ── Browser lockdown listeners (added once on mount) ──────────────────────
  useEffect(() => {
    function onBeforeUnload(e: BeforeUnloadEvent) {
      if (!isRunningRef.current) return
      e.preventDefault()
      e.returnValue = ''
    }

    function onPopState() {
      if (!isRunningRef.current) return
      // Push the guard state back immediately to re-arm the back-button trap
      history.pushState(null, '', window.location.pathname)
      setShowWarning(true)
    }

    function onFullscreenChange() {
      if (document.fullscreenElement || !isRunningRef.current) return
      // User escaped fullscreen — re-enter and warn
      document.documentElement.requestFullscreen().catch(() => {})
      showToastRef.current('Stay in your session', 2000)
    }

    function onVisibilityChange() {
      if (!isRunningRef.current) return
      if (document.hidden) {
        distractionCountRef.current += 1
        setDistractionCount(distractionCountRef.current)
      } else {
        const n = distractionCountRef.current
        if (n > 0) {
          showToastRef.current(
            `You left the session ${n} time${n > 1 ? 's' : ''} — stay focused`,
            3000,
          )
        }
      }
    }

    window.addEventListener('beforeunload', onBeforeUnload)
    window.addEventListener('popstate', onPopState)
    document.addEventListener('fullscreenchange', onFullscreenChange)
    document.addEventListener('visibilitychange', onVisibilityChange)

    return () => {
      window.removeEventListener('beforeunload', onBeforeUnload)
      window.removeEventListener('popstate', onPopState)
      document.removeEventListener('fullscreenchange', onFullscreenChange)
      document.removeEventListener('visibilitychange', onVisibilityChange)
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current)
    }
  }, [])

  // ── Cleanup on unmount ────────────────────────────────────────────────────
  useEffect(() => {
    return () => {
      syncSession(false, [])
      if (document.fullscreenElement) document.exitFullscreen().catch(() => {})
    }
  }, [])

  // ── Handlers ──────────────────────────────────────────────────────────────

  function handleRunningChange(running: boolean) {
    setIsRunning(running)
    isRunningRef.current = running
    syncSession(running, blockedAppsRef.current)

    if (running) {
      // Track session start time (only on first start, not resume)
      if (!sessionStartRef.current) sessionStartRef.current = Date.now()
      // Arm back-button guard (once)
      if (!hasHistoryGuard.current) {
        history.pushState(null, '', window.location.pathname)
        hasHistoryGuard.current = true
      }
      // Enter fullscreen
      document.documentElement.requestFullscreen().catch(() => {})
    }
  }

  function handleEnd() {
    const elapsed = sessionStartRef.current
      ? Math.round((Date.now() - sessionStartRef.current) / 1000)
      : seconds
    setCompletionData({ elapsedSeconds: elapsed, distractions: distractionCountRef.current })
    syncSession(false, [])
    setBlockedApps([])
    setIsRunning(false)
    isRunningRef.current = false
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {})
    setIsComplete(true)
  }

  function handleReset() {
    syncSession(false, [])
    setBlockedApps([])
    sessionStartRef.current = null
    hasHistoryGuard.current = false
    distractionCountRef.current = 0
    setDistractionCount(0)
  }

  function doExit() {
    syncSession(false, [])
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {})
    navigate('/')
  }

  function handleExitClick() {
    if (isRunning) {
      setShowWarning(true)
    } else {
      doExit()
    }
  }

  function handleConfirmQuit() {
    if (warningInput !== 'I am giving up') return
    setShowWarning(false)
    setWarningInput('')
    doExit()
  }

  function addApp(app: AppEntry) {
    const next = [...blockedApps, app]
    setBlockedApps(next)
    setShowPicker(false)
    if (isRunning) syncSession(true, next)
  }

  function removeApp(id: string) {
    if (isRunning) return
    setBlockedApps((prev) => prev.filter((a) => a.id !== id))
  }

  const availableApps = PRESET_APPS.filter((a) => !blockedApps.find((b) => b.id === a.id))

  // ── Completion screen ─────────────────────────────────────────────────────
  if (isComplete && completionData) {
    return (
      <CompletionScreen
        data={completionData}
        onBack={() => navigate('/')}
      />
    )
  }

  // ── Focus screen ──────────────────────────────────────────────────────────
  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen overflow-hidden bg-[#0D0D0F]">
      {/* Grain texture */}
      <svg className="fixed inset-0 w-full h-full pointer-events-none z-0 opacity-[0.045]" aria-hidden="true">
        <filter id="grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#grain)" />
      </svg>

      {/* Ambient glow */}
      <div className="radial-pulse absolute inset-0 pointer-events-none z-0"
        style={{ background: 'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(108,99,255,0.18) 0%, transparent 70%)' }} />

      {/* Toast banner */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            className="fixed top-5 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-xl bg-[#141418] border border-[#FF4D6D]/30 text-[#FF4D6D] text-sm font-medium shadow-lg whitespace-nowrap"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Exit button */}
      <button
        onClick={handleExitClick}
        className={`absolute top-6 left-6 z-10 flex items-center gap-2 text-sm transition-colors duration-200
          ${isRunning
            ? 'text-[#4A4A5A] hover:text-[#FF4D6D]'
            : 'text-[#8B8A99] hover:text-[#F0EFF5]'
          }`}
      >
        <ArrowLeft size={16} />
        Exit Focus
      </button>

      {/* Main content */}
      <div className="relative z-10 flex flex-col items-center gap-11 px-8 text-center max-w-lg w-full">
        {/* Task name */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
          className="flex flex-col gap-1.5"
        >
          <p className="text-xs font-medium text-[#6C63FF] tracking-wide">Now Focusing</p>
          <h1 className="font-display text-4xl font-bold text-[#F0EFF5] leading-tight">{task}</h1>
        </motion.div>

        {/* Timer */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.15, duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
        >
          <FocusTimer
            initialSeconds={seconds}
            onEnd={handleEnd}
            onRunningChange={handleRunningChange}
            onReset={handleReset}
          />
        </motion.div>

        {/* Blocked apps */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.4 }}
          className="w-full"
        >
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm text-[#4A4A5A]">blocked apps</span>
            {!isRunning && availableApps.length > 0 && (
              <div className="relative">
                <button
                  onClick={() => setShowPicker((v) => !v)}
                  className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#1C1C23] border border-[#2A2A35] text-[#8B8A99] text-xs hover:border-[#3A3A45] hover:text-[#F0EFF5] transition-all duration-200"
                >
                  <Plus size={11} />
                  Add
                </button>
                <AnimatePresence>
                  {showPicker && (
                    <motion.div
                      initial={{ opacity: 0, y: -6, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -4, scale: 0.97 }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-0 top-full mt-2 w-44 bg-[#1C1C23] border border-[#2A2A35] rounded-xl shadow-2xl overflow-hidden z-20"
                    >
                      {availableApps.map((app) => (
                        <button
                          key={app.id}
                          onClick={() => addApp(app)}
                          className="flex items-center gap-2.5 w-full px-3 py-2 text-sm text-[#F0EFF5] hover:bg-[#2A2A35] transition-colors duration-150 text-left"
                        >
                          <span className="text-base">{app.icon}</span>
                          {app.name}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}
          </div>

          {blockedApps.length === 0 ? (
            <p className="text-sm text-[#4A4A5A] text-center py-4">
              No apps blocked this session — add some to stay focused
            </p>
          ) : (
            <div className="flex items-center justify-center gap-3 flex-wrap">
              <AnimatePresence>
                {blockedApps.map((app) => (
                  <motion.div
                    key={app.id}
                    initial={{ opacity: 0, scale: 0.85 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    transition={{ type: 'spring', stiffness: 360, damping: 24 }}
                    className="relative flex flex-col items-center gap-1.5 px-4 py-3 rounded-xl bg-[#141418] border border-[#2A2A35]"
                  >
                    <span className="text-2xl opacity-60">{app.icon}</span>
                    <span className="text-xs text-[#4A4A5A]">{app.name}</span>
                    <button
                      onClick={() => removeApp(app.id)}
                      disabled={isRunning}
                      className={`absolute -top-2 -right-2 flex items-center justify-center w-5 h-5 rounded-full bg-[#1C1C23] border border-[#2A2A35] text-[#8B8A99] hover:bg-[#FF4D6D] hover:border-[#FF4D6D] hover:text-white transition-all duration-200
                        ${isRunning ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
                    >
                      <X size={9} />
                    </button>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </motion.div>
      </div>

      {/* Warning modal */}
      <AnimatePresence>
        {showWarning && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-6"
            style={{ background: 'rgba(13, 13, 15, 0.95)', backdropFilter: 'blur(8px)' }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.93, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.93, y: 12 }}
              transition={{ type: 'spring', stiffness: 280, damping: 24 }}
              className="w-full max-w-sm bg-[#141418] border border-[#2A2A35] rounded-2xl p-7 shadow-2xl"
            >
              <h2 className="font-display text-2xl font-bold text-[#F0EFF5] mb-2">
                Are you giving up?
              </h2>
              <p className="text-[#8B8A99] text-sm mb-6 leading-relaxed">
                Type the words below to end your session early
              </p>

              <div className="px-3 py-2 mb-4 rounded-lg bg-[#1C1C23] border border-[#2A2A35] text-center">
                <span className="font-mono text-sm text-[#4A4A5A]">I am giving up</span>
              </div>

              <input
                type="text"
                value={warningInput}
                onChange={(e) => setWarningInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleConfirmQuit()}
                placeholder="Type exactly..."
                autoFocus
                className="w-full px-4 py-2.5 rounded-xl bg-[#0D0D0F] border border-[#2A2A35] text-[#F0EFF5] text-sm placeholder:text-[#4A4A5A] focus:outline-none focus:border-[#FF4D6D]/40 transition-colors duration-200 mb-4"
              />

              <div className="flex gap-2">
                <button
                  onClick={() => { setShowWarning(false); setWarningInput('') }}
                  className="flex-1 py-2.5 rounded-xl border border-[#2A2A35] text-[#8B8A99] text-sm font-medium hover:border-[#3A3A45] hover:text-[#F0EFF5] transition-all duration-200"
                >
                  Stay focused
                </button>
                <button
                  onClick={handleConfirmQuit}
                  disabled={warningInput !== 'I am giving up'}
                  className="flex-1 py-2.5 rounded-xl bg-[#FF4D6D] text-white text-sm font-medium hover:bg-[#e6425f] transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed active:scale-95"
                >
                  End session
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
