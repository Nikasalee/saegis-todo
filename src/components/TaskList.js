import React from "react";
import TaskItem from "./TaskItem";

function TaskList({ tasks, markComplete, deleteTask }) {
  if (tasks.length === 0) return <p>No tasks yet!</p>;

  return (
    <>
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          markComplete={markComplete}
          deleteTask={deleteTask}
        />
      ))}
    </>
  );
}

export default TaskList;
