import React from "react";

function TaskItem({ task, markComplete, deleteTask }) {
  const isUrgent = !task.completed && new Date(task.deadline) - new Date() <= 3600000;

  return (
    <div className={`task-item ${task.completed ? "completed" : ""} ${isUrgent ? "urgent" : ""}`}>
      <div className="task-details">
        <span className="task-title">{task.title}</span>
        <span className="task-deadline">{new Date(task.deadline).toLocaleString()}</span>
      </div>
      <div>
        {!task.completed && <button onClick={() => markComplete(task.id)}>Complete</button>}
        <button onClick={() => deleteTask(task.id)}>Delete</button>
      </div>
    </div>
  );
}

export default TaskItem;
