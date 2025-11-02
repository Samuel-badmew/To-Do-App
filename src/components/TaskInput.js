// TaskInput Component - Handles adding new tasks with text and priority
import React, { useState } from 'react';
import './TaskInput.css';

function TaskInput({ onAddTask }) {
  const [inputValue, setInputValue] = useState('');
  const [selectedPriority, setSelectedPriority] = useState('medium');

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Validate input is not empty
    if (inputValue.trim() === '') {
      return;
    }

    // Call parent function to add task
    onAddTask(inputValue.trim(), selectedPriority);
    
    // Reset form
    setInputValue('');
    setSelectedPriority('medium');
  };

  return (
    <form className="task-input-form" onSubmit={handleSubmit}>
      <div className="input-group">
        <input
          type="text"
          className="task-input"
          placeholder="What needs to be done?"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          maxLength={200}
        />
        
        {/* Priority selector */}
        <select
          className="priority-select"
          value={selectedPriority}
          onChange={(e) => setSelectedPriority(e.target.value)}
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>

        <button type="submit" className="add-button">
          <span className="add-icon">+</span>
          Add Task
        </button>
      </div>
    </form>
  );
}

export default TaskInput;
