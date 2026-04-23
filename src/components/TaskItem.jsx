import React, { useState } from 'react'
import './TaskItem.css'

function TaskItem({ task, onToggle, onEdit, onDelete }) {
  const [isEditing, setEditing] = useState(false)
  const [editValue, setEditVal] = useState(task.text)

  function startEdit() {
    setEditVal(task.text)
    setEditing(true)
  }

  function saveEdit() {
    const trimmed = editValue.trim()
    if (!trimmed) return
    onEdit(task.id, trimmed)
    setEditing(false)
  }

  function cancelEdit() {
    setEditVal(task.text)
    setEditing(false)
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter')  saveEdit()
    if (e.key === 'Escape') cancelEdit()
  }

  function formatDate(iso) {
    return new Date(iso).toLocaleDateString('en-IN', {
      day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit'
    })
  }

  return (
    <div
      className={`task-item ${task.completed ? 'completed' : ''} ${isEditing ? 'editing' : ''}`}
      role="listitem"
    >
      <div
        className="checkbox-wrapper"
        onClick={() => !isEditing && onToggle(task.id)}
        aria-label={`Mark as ${task.completed ? 'incomplete' : 'complete'}`}
      >
        <input
          type="checkbox"
          className="real-checkbox"
          checked={task.completed}
          readOnly
          tabIndex={-1}
        />
        <div className="custom-checkbox" role="checkbox" aria-checked={task.completed}>
          <svg className="check-svg" width="11" height="8" viewBox="0 0 11 8" fill="none">
            <path
              d="M1.5 4L4 6.5L9.5 1.5"
              stroke="white"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>

      <div className="task-content">
        {isEditing ? (
          <input
            type="text"
            className="edit-input"
            value={editValue}
            onChange={(e) => setEditVal(e.target.value)}
            onKeyDown={handleKeyDown}
            autoFocus
            maxLength={120}
            aria-label="Edit task"
          />
        ) : (
          <>
            <p className={`task-text ${task.completed ? 'done' : ''}`}>
              {task.text}
            </p>
            <div className="task-meta">
              <span className="task-timestamp">{formatDate(task.createdAt)}</span>
              {task.completed && (
                <span className="completed-badge">✓ Done</span>
              )}
            </div>
          </>
        )}
      </div>

      <div className="task-actions">
        {isEditing ? (
          <>
            <button className="action-btn save-btn"   onClick={saveEdit}   title="Save (Enter)">✓</button>
            <button className="action-btn cancel-btn" onClick={cancelEdit} title="Cancel (Esc)">✕</button>
          </>
        ) : (
          <>
            {!task.completed && (
              <button className="action-btn edit-btn" onClick={startEdit} title="Edit">
                <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
                  <path d="M9 1.5L11.5 4L4.5 11H2V8.5L9 1.5Z" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
            )}
            <button className="action-btn delete-btn" onClick={() => onDelete(task.id)} title="Delete">
              <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
                <path d="M2 3.5H11M4.5 3.5V2.5C4.5 2 5 1.5 5.5 1.5H7.5C8 1.5 8.5 2 8.5 2.5V3.5M5.5 6V9.5M7.5 6V9.5M3 3.5L3.5 10.5C3.5 11 4 11.5 4.5 11.5H8.5C9 11.5 9.5 11 9.5 10.5L10 3.5H3Z" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </>
        )}
      </div>
    </div>
  )
}

export default TaskItem
