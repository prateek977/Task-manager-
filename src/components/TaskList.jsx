import React from 'react'
import TaskItem from './TaskItem'

function TaskList({ tasks, onToggle, onEdit, onDelete, filter }) {
  const visible = tasks.filter((t) => {
    if (filter === 'active') return !t.completed
    if (filter === 'completed') return t.completed
    return true
  })

  const emptyStates = {
    all:       { title: 'No tasks yet', sub: 'Add your first task above to get started.' },
    active:    { title: 'All done!',    sub: "You've completed everything. Great work!" },
    completed: { title: 'Nothing here', sub: 'Mark tasks as complete to see them here.' },
  }

  if (visible.length === 0) {
    const e = emptyStates[filter]
    return (
      <div className="empty-state" role="status" aria-live="polite">
        <h3>{e.title}</h3>
        <p>{e.sub}</p>
      </div>
    )
  }

  return (
    <div role="list">
      {visible.map((task, i) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={onToggle}
          onEdit={onEdit}
          onDelete={onDelete}
          style={{ animationDelay: `${i * 30}ms` }}
        />
      ))}
    </div>
  )
}

export default TaskList
