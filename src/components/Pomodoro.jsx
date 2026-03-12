import { useState, useEffect, useRef, useCallback } from 'react'
import { Play, Pause, RotateCcw, SkipForward } from 'lucide-react'

const MODES = {
  focus: { label: 'Focus', duration: 25 * 60, color: '#58a6ff' },
  short: { label: 'Short Break', duration: 5 * 60, color: '#39d353' },
  long: { label: 'Long Break', duration: 15 * 60, color: '#bc8cff' },
}

const RADIUS = 42
const CIRCUMFERENCE = 2 * Math.PI * RADIUS

export default function Pomodoro() {
  const [mode, setMode] = useState('focus')
  const [timeLeft, setTimeLeft] = useState(MODES.focus.duration)
  const [running, setRunning] = useState(false)
  const [sessions, setSessions] = useState(0)
  const intervalRef = useRef(null)

  const currentMode = MODES[mode]
  const progress = timeLeft / currentMode.duration
  const dashOffset = CIRCUMFERENCE * (1 - progress)

  const minutes = Math.floor(timeLeft / 60)
  const seconds = timeLeft % 60

  const stop = useCallback(() => {
    clearInterval(intervalRef.current)
    setRunning(false)
  }, [])

  const reset = useCallback(() => {
    stop()
    setTimeLeft(currentMode.duration)
  }, [stop, currentMode.duration])

  const switchMode = useCallback((newMode) => {
    stop()
    setMode(newMode)
    setTimeLeft(MODES[newMode].duration)
  }, [stop])

  const skip = useCallback(() => {
    stop()
    if (mode === 'focus') {
      const next = sessions % 4 === 3 ? 'long' : 'short'
      switchMode(next)
    } else {
      switchMode('focus')
    }
  }, [stop, mode, sessions, switchMode])

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => {
        setTimeLeft(t => {
          if (t <= 1) {
            clearInterval(intervalRef.current)
            setRunning(false)
            if (mode === 'focus') {
              setSessions(s => s + 1)
            }
            // Notify
            if (Notification.permission === 'granted') {
              new Notification(mode === 'focus' ? '🍅 Focus session complete!' : '💪 Break over — time to focus!', {
                body: mode === 'focus' ? 'Take a well-deserved break.' : 'Get back to work!',
              })
            }
            return 0
          }
          return t - 1
        })
      }, 1000)
    }
    return () => clearInterval(intervalRef.current)
  }, [running, mode])

  const requestNotifications = () => {
    if (Notification.permission === 'default') {
      Notification.requestPermission()
    }
  }

  return (
    <div className="flex flex-col h-full">
      <div className="card-title">
        <span>🍅</span>
        Pomodoro Timer
        {sessions > 0 && (
          <span className="ml-auto badge bg-bg-secondary text-text-secondary">
            {sessions} session{sessions !== 1 ? 's' : ''}
          </span>
        )}
      </div>

      {/* Mode selector */}
      <div className="flex gap-1 mb-4 bg-bg-secondary rounded-lg p-0.5">
        {Object.entries(MODES).map(([key, m]) => (
          <button
            key={key}
            onClick={() => switchMode(key)}
            className={`flex-1 py-1 rounded-md text-xs font-medium transition-all duration-150 cursor-pointer border-0 ${
              mode === key
                ? 'text-text-primary'
                : 'text-text-secondary hover:text-text-primary'
            }`}
            style={mode === key ? { backgroundColor: currentMode.color + '22', color: currentMode.color } : {}}
          >
            {m.label}
          </button>
        ))}
      </div>

      {/* Ring timer */}
      <div className="flex-1 flex flex-col items-center justify-center">
        <div className="relative" onClick={requestNotifications}>
          <svg width="120" height="120" viewBox="0 0 100 100">
            {/* Track */}
            <circle
              cx="50" cy="50" r={RADIUS}
              fill="none"
              stroke="#21262d"
              strokeWidth="6"
            />
            {/* Progress */}
            <circle
              cx="50" cy="50" r={RADIUS}
              fill="none"
              stroke={currentMode.color}
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray={CIRCUMFERENCE}
              strokeDashoffset={dashOffset}
              style={{
                transform: 'rotate(-90deg)',
                transformOrigin: '50% 50%',
                transition: 'stroke-dashoffset 0.5s ease',
                filter: `drop-shadow(0 0 6px ${currentMode.color}66)`,
              }}
            />
            {/* Time text */}
            <text
              x="50" y="46"
              textAnchor="middle"
              dominantBaseline="middle"
              fill="#e6edf3"
              fontSize="14"
              fontFamily="JetBrains Mono, monospace"
              fontWeight="600"
            >
              {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
            </text>
            <text
              x="50" y="60"
              textAnchor="middle"
              dominantBaseline="middle"
              fill="#8b949e"
              fontSize="6"
              fontFamily="Inter, sans-serif"
            >
              {currentMode.label.toUpperCase()}
            </text>
          </svg>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-3 mt-4">
          <button
            onClick={reset}
            className="w-8 h-8 flex items-center justify-center rounded-lg text-text-secondary hover:text-text-primary hover:bg-bg-hover transition-all cursor-pointer border-0 bg-transparent"
            title="Reset"
          >
            <RotateCcw size={14} />
          </button>

          <button
            onClick={() => setRunning(r => !r)}
            className="w-10 h-10 flex items-center justify-center rounded-full transition-all cursor-pointer border-0 active:scale-95"
            style={{
              backgroundColor: currentMode.color,
              color: '#0d1117',
              boxShadow: running ? `0 0 16px ${currentMode.color}66` : 'none',
            }}
          >
            {running ? <Pause size={16} /> : <Play size={16} />}
          </button>

          <button
            onClick={skip}
            className="w-8 h-8 flex items-center justify-center rounded-lg text-text-secondary hover:text-text-primary hover:bg-bg-hover transition-all cursor-pointer border-0 bg-transparent"
            title="Skip"
          >
            <SkipForward size={14} />
          </button>
        </div>

        {/* Sessions dots */}
        <div className="flex gap-1.5 mt-3">
          {[0, 1, 2, 3].map(i => (
            <div
              key={i}
              className="w-1.5 h-1.5 rounded-full transition-all"
              style={{
                backgroundColor: i < sessions % 4 ? currentMode.color : '#21262d',
                boxShadow: i < sessions % 4 ? `0 0 4px ${currentMode.color}88` : 'none',
              }}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
