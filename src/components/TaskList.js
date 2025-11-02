// TaskList Component - Renders a list of tasks
import React from 'react';
import TaskItem from './TaskItem';
import './TaskList.css';

function TaskList({ 
  tasks, 
  onToggleTask, 
  onDeleteTask, 
  onUpdatePriority,
  onDragStart,
  onDragOver,
  onDrop,
  onDragEnd,
  filter 
}) {
  // Display message when no tasks match the filter
  if (tasks.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon">📝</div>
        <p className="empty-message">
          {filter === 'completed' && 'No completed tasks yet'}
          {filter === 'pending' && 'No pending tasks'}
          {filter === 'all' && 'No tasks yet. Add one to get started!'}
        </p>
      </div>
    );
  }

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggle={onToggleTask}
          onDelete={onDeleteTask}
          onUpdatePriority={onUpdatePriority}
          onDragStart={onDragStart}
          onDragOver={onDragOver}
          onDrop={onDrop}
          onDragEnd={onDragEnd}
        />
      ))}
    </div>
  );
}

export default TaskList;
