import React, { useState } from "react";
import { useTasks } from "../context/TaskContext";

function TaskForm() {
  const { addTask } = useTasks();

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    priority: "Low",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.title.trim() || !formData.description.trim()) {
      alert("Please fill all fields.");
      return;
    }

    addTask({
      title: formData.title.trim(),
      description: formData.description.trim(),
      priority: formData.priority,
    });

    setFormData({
      title: "",
      description: "",
      priority: "Low",
    });
  };

  return (
    <form className="task-form card" onSubmit={handleSubmit}>
      <h2>Add New Task</h2>

      <input
        type="text"
        name="title"
        placeholder="Enter task title"
        value={formData.title}
        onChange={handleChange}
        className="input"
      />

      <textarea
        name="description"
        placeholder="Enter task description"
        value={formData.description}
        onChange={handleChange}
        className="input textarea"
        rows="4"
      />

      <select
        name="priority"
        value={formData.priority}
        onChange={handleChange}
        className="input"
      >
        <option value="Low">Low</option>
        <option value="Medium">Medium</option>
        <option value="High">High</option>
      </select>

      <button type="submit" className="btn btn-primary">
        Add Task
      </button>
    </form>
  );
}

export default TaskForm;