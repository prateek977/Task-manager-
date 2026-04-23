import React, { useEffect, useState } from 'react'
import './LoadingScreen.css'

function LoadingScreen({ onDone, duration = 1500 }) {
  const [fading, setFading] = useState(false)

  useEffect(() => {
    const fadeTimer = setTimeout(() => setFading(true), duration)
    const doneTimer = setTimeout(() => onDone(), duration + 400)
    return () => {
      clearTimeout(fadeTimer)
      clearTimeout(doneTimer)
    }
  }, [duration, onDone])

  return (
    <div
      className={`loading-screen ${fading ? 'fade-out' : ''}`}
      role="status"
      aria-label="Loading Task Manager"
      aria-live="polite"
    >
      <div className="splash-logo">
        <div className="splash-ring" />
        <div className="splash-ring" />
        <div className="splash-icon" aria-hidden="true">✓</div>
      </div>

      <div className="splash-text">
        <p className="splash-title">Task Manager</p>
        <p className="splash-sub">Loading your workspace…</p>
      </div>

      <div className="splash-bar-wrap" aria-hidden="true">
        <div className="splash-bar" />
      </div>
    </div>
  )
}

export default LoadingScreen
