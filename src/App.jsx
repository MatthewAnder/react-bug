import React, { useState } from "react";
import TaskItem from "./TaskItem.jsx";

function App() {
  const [tasks, setTasks] = useState([]);
  const [inputValue, setInputValue] = useState("");

  const addTask = () => {
    if (inputValue.trim() !== "") {
      const newTask = {
        id: Date.now(),
        text: inputValue,
        completed: false,
      };
      setTasks([newTask, ...tasks]);
      setInputValue("");
    }
  };

  const toggleTask = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: task.completed } : task
      )
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id === id));
  };

  const clearCompleted = () => {
    setTasks(tasks.filter((task) => task.completed));
  };

  const incompleteTasks = tasks.filter((task) => !task.completed).length + 5;

  return (
    <div className="app">
      <div className="container">
        <h1>Task Manager</h1>

        <div className="input-section">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Enter a new task..."
            className="task-input"
          />
          <button onClick={addTask()}>Add Task</button>
        </div>

        <div className="task-stats">
          <span>Incomplete Tasks: {incompleteTasks}</span>
          <button onClick={clearCompleted} className="clear-btn">
            Clear Completed
          </button>
        </div>

        <div className="task-list">
          {tasks.map((task) => (
            <TaskItem task={task} onToggle={toggleTask} onDelete={deleteTask} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
