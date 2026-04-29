import React, { useState, useEffect } from "react";
import "./App.css";

// Basic Component for Student Task Manager
function App() {
  // Initial state for a single task
  const initialTaskState = {
    name: "",
    subject: "",
    priority: "Low",
    date: "",
    description: "",
  };

  // Application state
  const [task, setTask] = useState(initialTaskState);
  const [tasks, setTasks] = useState(() => {
    const saved = localStorage.getItem("studentTasks");
    return saved ? JSON.parse(saved) : [];
  });
  const [search, setSearch] = useState("");
  const [editIndex, setEditIndex] = useState(null);

  // Effect to save tasks in local storage
  useEffect(() => {
    localStorage.setItem("studentTasks", JSON.stringify(tasks));
  }, [tasks]);

  // Handle input changes
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setTask({ ...task, [name]: value });
  };

  // Add or Update a task
  const handleSubmit = (e) => {
    e.preventDefault();

    if (task.name.trim() === "") {
      alert("Please enter a task name.");
      return;
    }

    if (editIndex !== null) {
      // Editing Mode
      const updatedTasks = [...tasks];
      updatedTasks[editIndex] = { ...task };
      setTasks(updatedTasks);
      setEditIndex(null);
    } else {
      // Adding Mode
      const newTask = { ...task, id: Date.now(), completed: false };
      setTasks([newTask, ...tasks]);
    }

    // Reset the form
    setTask(initialTaskState);
  };

  // Delete a task
  const deleteTask = (index) => {
    if (window.confirm("Are you sure you want to delete this task?")) {
      const updatedTasks = tasks.filter((_, i) => i !== index);
      setTasks(updatedTasks);
    }
  };

  // Start editing a task
  const startEdit = (index) => {
    setTask(tasks[index]);
    setEditIndex(index);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Mark task as completed
  const toggleComplete = (index) => {
    const updatedTasks = [...tasks];
    updatedTasks[index].completed = !updatedTasks[index].completed;
    setTasks(updatedTasks);
  };

  // Filter tasks based on search input
  const filteredTasks = tasks.filter((t) =>
    t.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="App">
      <header>
        <h1>📚 Task Manager</h1>
        <p>Stay organized and boost your student productivity.</p>
      </header>

      {/* Search Input Control */}
      <div className="controls">
        <input
          type="text"
          className="search-box"
          placeholder="🔍 Search tasks by name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Task Creation Form Card */}
      <form className="task-form" onSubmit={handleSubmit}>
        <h3>{editIndex !== null ? "📝 Edit Task" : "✨ Create New Task"}</h3>
        
        <div className="form-grid">
          <div className="form-group full-width">
            <label>Task Name *</label>
            <input
              name="name"
              type="text"
              placeholder="e.g., Read Physics Chapter 1"
              value={task.name}
              onChange={handleInputChange}
              onKeyDown={(e) => e.key === "Enter" && handleSubmit(e)}
            />
          </div>

          <div className="form-group">
            <label>Subject</label>
            <input
              name="subject"
              type="text"
              placeholder="e.g., Physics"
              value={task.subject}
              onChange={handleInputChange}
            />
          </div>

          <div className="form-group">
            <label>Priority</label>
            <select name="priority" value={task.priority} onChange={handleInputChange}>
              <option value="High">🔴 High Priority</option>
              <option value="Medium">🟠 Medium Priority</option>
              <option value="Low">🟢 Low Priority</option>
            </select>
          </div>

          <div className="form-group">
            <label>Due Date</label>
            <input
              name="date"
              type="date"
              value={task.date}
              onChange={handleInputChange}
            />
          </div>

          <div className="form-group">
            <label>Task Description (Optional)</label>
            <textarea
              name="description"
              placeholder="Enter some notes about this task..."
              value={task.description}
              onChange={handleInputChange}
              rows="3"
            />
          </div>
        </div>

        <div className="btn-row">
          <button type="submit" className="btn btn-add">
            {editIndex !== null ? "Update Task" : "Add Task"}
          </button>
          
          {editIndex !== null && (
            <button 
              type="button" 
              className="btn btn-cancel" 
              onClick={() => { setEditIndex(null); setTask(initialTaskState); }}
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      {/* Task List Grid Section */}
      <div className="task-list-section">
        <div className="task-list-title">
          <h2>Your Tasks</h2>
          <span>Total: <strong>{filteredTasks.length}</strong></span>
        </div>

        {filteredTasks.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px', color: '#bdc3c7' }}>
            <p>No tasks found. Start by adding one above!</p>
          </div>
        ) : (
          <div className="task-items-container">
            {filteredTasks.map((t, index) => (
              <div
                key={t.id}
                className={`task-item ${t.priority.toLowerCase()}-priority`}
              >
                <h3 className={t.completed ? "completed-text" : ""}>
                  {t.name}
                  {t.completed && <small style={{ color: '#2ecc71', fontSize: '0.8rem' }}> (Completed)</small>}
                </h3>
                
                <div className="task-info">
                  {t.subject && <span className="info-tag">📌 {t.subject}</span>}
                  {t.date && <span className="info-tag">📅 {t.date}</span>}
                  <span className="info-tag">⚡ {t.priority} Priority</span>
                </div>

                {t.description && <p className="task-desc">{t.description}</p>}

                <div className="task-actions">
                  <button
                    className="action-btn btn-done"
                    onClick={() => toggleComplete(index)}
                  >
                    {t.completed ? "Undo" : "Complete"}
                  </button>
                  <button
                    className="action-btn btn-edit"
                    onClick={() => startEdit(index)}
                  >
                    Edit
                  </button>
                  <button
                    className="action-btn btn-del"
                    onClick={() => deleteTask(index)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
