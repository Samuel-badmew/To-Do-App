// Main App Component - Manages all state and logic for the To-Do application
import React, { useState, useEffect } from 'react';
import './App.css';
import TaskInput from './components/TaskInput';
import TaskList from './components/TaskList';
import FilterButtons from './components/FilterButtons';
import ThemeToggle from './components/ThemeToggle';

function App() {
  // State management for tasks, filter, theme, and input
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('all'); // 'all', 'completed', 'pending'
  const [theme, setTheme] = useState('light'); // 'light' or 'dark'
  const [draggedTask, setDraggedTask] = useState(null);

  // Load tasks and theme from localStorage on component mount
  useEffect(() => {
    const savedTasks = localStorage.getItem('tasks');
    const savedTheme = localStorage.getItem('theme');
    
    if (savedTasks) {
      try {
        setTasks(JSON.parse(savedTasks));
      } catch (error) {
        console.error('Error loading tasks from localStorage:', error);
      }
    }
    
    if (savedTheme) {
      setTheme(savedTheme);
    }
  }, []);

  // Save tasks to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]);

  // Save theme to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('theme', theme);
    // Apply theme class to body element for global styling
    document.body.className = theme;
  }, [theme]);

  // Add a new task
  const addTask = (text, priority = 'medium') => {
    const newTask = {
      id: Date.now(), // Use timestamp as unique ID
      text: text,
      completed: false,
      priority: priority,
      createdAt: new Date().toISOString()
    };
    setTasks([newTask, ...tasks]); // Add new task to the beginning
  };

  // Toggle task completion status
  const toggleTask = (id) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  // Delete a task by ID
  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  // Update task priority
  const updatePriority = (id, priority) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, priority } : task
    ));
  };

  // Filter tasks based on current filter state
  const getFilteredTasks = () => {
    switch (filter) {
      case 'completed':
        return tasks.filter(task => task.completed);
      case 'pending':
        return tasks.filter(task => !task.completed);
      default:
        return tasks;
    }
  };

  // Calculate task statistics
  const stats = {
    total: tasks.length,
    completed: tasks.filter(t => t.completed).length,
    pending: tasks.filter(t => !t.completed).length
  };

  // Toggle theme between light and dark
  const toggleTheme = () => {
    setTheme(prevTheme => prevTheme === 'light' ? 'dark' : 'light');
  };

  // Drag and drop handlers
  const handleDragStart = (task) => {
    setDraggedTask(task);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (targetTask) => {
    if (!draggedTask || draggedTask.id === targetTask.id) return;

    const draggedIndex = tasks.findIndex(t => t.id === draggedTask.id);
    const targetIndex = tasks.findIndex(t => t.id === targetTask.id);

    const newTasks = [...tasks];
    newTasks.splice(draggedIndex, 1);
    newTasks.splice(targetIndex, 0, draggedTask);

    setTasks(newTasks);
    setDraggedTask(null);
  };

  const handleDragEnd = () => {
    setDraggedTask(null);
  };

  return (
    <div className={`app ${theme}`}>
      <div className="container">
        {/* Header with theme toggle */}
        <header className="app-header">
          <h1 className="app-title">
            <span className="title-icon">✓</span>
            My To-Do List
          </h1>
          <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
        </header>

        {/* Statistics display */}
        <div className="stats">
          <div className="stat-item">
            <span className="stat-value">{stats.total}</span>
            <span className="stat-label">Total</span>
          </div>
          <div className="stat-item">
            <span className="stat-value">{stats.pending}</span>
            <span className="stat-label">Pending</span>
          </div>
          <div className="stat-item">
            <span className="stat-value">{stats.completed}</span>
            <span className="stat-label">Completed</span>
          </div>
        </div>

        {/* Task input form */}
        <TaskInput onAddTask={addTask} />

        {/* Filter buttons */}
        <FilterButtons 
          currentFilter={filter} 
          onFilterChange={setFilter}
          stats={stats}
        />

        {/* Task list */}
        <TaskList
          tasks={getFilteredTasks()}
          onToggleTask={toggleTask}
          onDeleteTask={deleteTask}
          onUpdatePriority={updatePriority}
          onDragStart={handleDragStart}
          onDragOver={handleDragOver}
          onDrop={handleDrop}
          onDragEnd={handleDragEnd}
          filter={filter}
        />

        {/* Footer */}
        <footer className="app-footer">
          <p>Drag tasks to reorder • Click priority tags to change</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
