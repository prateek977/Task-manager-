import React, { useState, useEffect } from 'react'
import AddTask       from './components/AddTask'
import TaskList      from './components/TaskList'
import LoadingScreen from './components/LoadingScreen'
import './App.css'

function loadTasks() {
  try {
    const raw = localStorage.getItem('daily-tasks')
    return raw ? JSON.parse(raw) : []
  } catch { return [] }
}

function genId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
}

function formatToday() {
  return new Date().toLocaleDateString('en-IN', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric'
  })
}

function App() {
  const [tasks,   setTasks]   = useState(loadTasks)
  const [filter,  setFilter]  = useState('all')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    localStorage.setItem('daily-tasks', JSON.stringify(tasks))
  }, [tasks])

  function handleAdd(text) {
    setTasks(prev => [...prev, {
      id:        genId(),
      text,
      completed: false,
      createdAt: new Date().toISOString(),
    }])
  }

  function handleToggle(id) {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t))
  }

  function handleEdit(id, newText) {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, text: newText } : t))
  }

  function handleDelete(id) {
    setTasks(prev => prev.filter(t => t.id !== id))
  }

  function handleClearCompleted() {
    setTasks(prev => prev.filter(t => !t.completed))
  }

  const total      = tasks.length
  const done       = tasks.filter(t => t.completed).length
  const pending    = total - done
  const pct        = total === 0 ? 0 : Math.round((done / total) * 100)
  const RADIUS     = 32
  const CIRC       = 2 * Math.PI * RADIUS
  const dashOffset = CIRC - (pct / 100) * CIRC

  const filterLabel = { all: 'All Tasks', active: 'Active Tasks', completed: 'Completed Tasks' }

  return (
    <>
      {loading && (
        <LoadingScreen onDone={() => setLoading(false)} duration={1500} />
      )}

      <div className="app-wrapper">

        {/* ── SIDEBAR ── */}
        <aside className="sidebar">
          <div className="sidebar-logo">
            <div className="logo-mark">✓</div>
            <h1 className="app-title">Task Manager</h1>
          </div>

          <div className="sidebar-progress">
            <div className="progress-ring-container">
              <svg className="progress-ring" viewBox="0 0 80 80" aria-hidden="true">
                <circle className="progress-track" cx="40" cy="40" r={RADIUS} />
                <circle
                  className={`progress-fill ${done === total && total > 0 ? 'all-done' : ''}`}
                  cx="40" cy="40" r={RADIUS}
                  strokeDasharray={CIRC}
                  strokeDashoffset={dashOffset}
                />
              </svg>
              <span className="progress-label">{pct}%</span>
            </div>
            <div className="progress-info">
              <p className="progress-title">{done} of {total} done</p>
              <p className="progress-sub">
                {total === 0 ? 'No tasks yet' : pct === 100 ? 'All complete! 🎉' : `${pending} remaining`}
              </p>
            </div>
          </div>

          <div className="sidebar-stats">
            <p className="sidebar-stats-title">Overview</p>
            {[
              { label: 'Total',     val: total,   cls: 'total'   },
              { label: 'Pending',   val: pending,  cls: 'pending' },
              { label: 'Completed', val: done,     cls: 'done'    },
            ].map(({ label, val, cls }) => (
              <div className="stat-row" key={cls}>
                <div className="stat-row-left">
                  <span className={`stat-dot ${cls}`} />
                  {label}
                </div>
                <span className="stat-val">{val}</span>
              </div>
            ))}
          </div>

          <nav className="sidebar-nav">
            <p className="sidebar-nav-title">Filter</p>
            <div className="nav-tab-grid">
              {[
                { key: 'all',       label: 'All Tasks',  count: total   },
                { key: 'active',    label: 'Active',     count: pending },
                { key: 'completed', label: 'Completed',  count: done    },
              ].map(({ key, label, count }) => (
                <button
                  key={key}
                  className={`nav-tab ${filter === key ? 'active' : ''}`}
                  onClick={() => setFilter(key)}
                  aria-pressed={filter === key}
                >
                  {label}
                  <span className="nav-tab-count">{count}</span>
                </button>
              ))}
            </div>
          </nav>

          <div className="sidebar-footer">
            <span className="footer-dot" aria-hidden="true" />
            <p className="footer-text">Auto-saved</p>
          </div>
        </aside>

        {/* ── MAIN CONTENT ── */}
        <main className="main-content" role="main">

          <div className="topbar">
            <div className="topbar-left">
              <h2>{filterLabel[filter]}</h2>
              <p className="app-date">{formatToday()}</p>
            </div>
            {done > 0 && (
              <button
                className="clear-btn"
                onClick={handleClearCompleted}
                aria-label={`Clear ${done} completed tasks`}
              >
                Clear {done} completed
              </button>
            )}
          </div>

          <div className="add-section">
            <AddTask onAdd={handleAdd} />
          </div>

          <div className="task-list-section">
            <TaskList
              tasks={tasks}
              onToggle={handleToggle}
              onEdit={handleEdit}
              onDelete={handleDelete}
              filter={filter}
            />
          </div>

        </main>
      </div>
    </>
  )
}

export default App
