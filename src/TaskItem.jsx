import React from "react";

function TaskItem({ task, onToggle, onDelete }) {
  return (
    <div className="task-item">
      <input
        type="checkbox"
        checked={task.completed}
        onClick={() => onToggle(task.id)}
        className="task-checkbox"
      />
      <span className={task.completed ? "completed" : ""}>{task.text}</span>
      <button onClick={() => onDelete(task.id)} className="delete-btn">
        Delete
      </button>
    </div>
  );
}

export default TaskItem;
