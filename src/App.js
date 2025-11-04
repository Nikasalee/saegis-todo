import React, { useState, useEffect } from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState(JSON.parse(localStorage.getItem("tasks")) || []);

  const addTask = (task) => {
    const updatedTasks = [...tasks, task];
    setTasks(updatedTasks);
    localStorage.setItem("tasks", JSON.stringify(updatedTasks));
  };

  const markComplete = (id) => {
    const updatedTasks = tasks.map((task) =>
      task.id === id ? { ...task, completed: true } : task
    );
    setTasks(updatedTasks);
    localStorage.setItem("tasks", JSON.stringify(updatedTasks));
  };

  const deleteTask = (id) => {
    const updatedTasks = tasks.filter((task) => task.id !== id);
    setTasks(updatedTasks);
    localStorage.setItem("tasks", JSON.stringify(updatedTasks));
  };

  useEffect(() => {
    if (Notification.permission !== "granted") {
      Notification.requestPermission();
    }

    const interval = setInterval(() => {
      tasks.forEach((task) => {
        const now = new Date();
        const deadline = new Date(task.deadline);
        if (!task.completed && deadline - now <= 3600000 && deadline - now > 0) {
          new Notification("Assignment Deadline!", { body: `${task.title} is due soon!` });
        }
      });
    }, 60000);

    return () => clearInterval(interval);
  }, [tasks]);

  return (
    <div className="App">
      <h1>Saegis To-Do App</h1>
      <TaskForm addTask={addTask} />
      <div className="task-container">
        <TaskList tasks={tasks} markComplete={markComplete} deleteTask={deleteTask} />
      </div>
    </div>
  );
}

export default App;
