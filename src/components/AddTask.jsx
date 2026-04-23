import React, { useState, useRef } from 'react'
import './AddTask.css'

function AddTask({ onAdd }) {
  const [value, setValue]    = useState('')
  const [hasError, setError] = useState(false)
  const inputRef             = useRef(null)

  function handleChange(e) {
    setValue(e.target.value)
    if (hasError) setError(false)
  }

  function handleSubmit(e) {
    e.preventDefault()
    const trimmed = value.trim()
    if (!trimmed) {
      setError(true)
      inputRef.current?.focus()
      return
    }
    onAdd(trimmed)
    setValue('')
    setError(false)
  }

  return (
    <div>
      <form
        onSubmit={handleSubmit}
        className={`add-task-form ${hasError ? 'has-error' : ''}`}
        aria-label="Add new task"
      >
        <span className="input-prefix" aria-hidden="true">＋</span>

        <input
          ref={inputRef}
          type="text"
          id="task-input"
          className="task-input"
          value={value}
          onChange={handleChange}
          placeholder="Add a task…"
          maxLength={120}
          autoComplete="off"
          aria-label="New task text"
          aria-invalid={hasError}
        />

        <button type="submit" className="add-btn" aria-label="Add task">
          Add task
        </button>
      </form>

      <p className="input-hint">
        Press <span className="kbd-hint">↵</span> to add
      </p>
    </div>
  )
}

export default AddTask
