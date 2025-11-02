// TaskItem Component - Individual task with checkbox, text, priority, and delete button
import React, { useState } from 'react';
import './TaskItem.css';

function TaskItem({ 
  task, 
  onToggle, 
  onDelete, 
  onUpdatePriority,
  onDragStart,
  onDragOver,
  onDrop,
  onDragEnd
}) {
  const [isDragging, setIsDragging] = useState(false);

  // Priority configuration with monochrome colors
  const priorities = {
    high: { label: 'High', color: '#000000', next: 'medium' },
    medium: { label: 'Medium', color: '#666666', next: 'low' },
    low: { label: 'Low', color: '#999999', next: 'high' }
  };

  // Handle priority cycle (High -> Medium -> Low -> High)
  const handlePriorityClick = () => {
    const nextPriority = priorities[task.priority].next;
    onUpdatePriority(task.id, nextPriority);
  };

  // Drag handlers
  const handleDragStart = (e) => {
    setIsDragging(true);
    onDragStart(task);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragEnd = () => {
    setIsDragging(false);
    onDragEnd();
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    onDragOver(e);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    onDrop(task);
  };

  return (
    <div
      className={`task-item ${task.completed ? 'completed' : ''} ${isDragging ? 'dragging' : ''}`}
      draggable
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onDragOver={handleDragOver}
      onDrop={handleDrop}
    >
      {/* Drag handle indicator */}
      <div className="drag-handle">⋮⋮</div>

      {/* Checkbox for task completion */}
      <div className="checkbox-wrapper">
        <input
          type="checkbox"
          className="task-checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
          id={`task-${task.id}`}
        />
        <label htmlFor={`task-${task.id}`} className="checkbox-label"></label>
      </div>

      {/* Task text */}
      <div className="task-content">
        <span className="task-text">{task.text}</span>
      </div>

      {/* Priority badge - clickable to cycle through priorities */}
      <button
        className="priority-badge"
        style={{ backgroundColor: priorities[task.priority].color }}
        onClick={handlePriorityClick}
        title="Click to change priority"
      >
        {priorities[task.priority].label}
      </button>

      {/* Delete button */}
      <button
        className="delete-button"
        onClick={() => onDelete(task.id)}
        aria-label="Delete task"
      >
        <span className="delete-icon">×</span>
      </button>
    </div>
  );
}

export default TaskItem;
