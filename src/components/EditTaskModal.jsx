import React, { useState } from "react";
import { useTasks } from "../context/TaskContext";

function EditTaskModal({ task, onClose }) {
  const { updateTask } = useTasks();

  const [formData, setFormData] = useState({
    title: task.title,
    description: task.description,
    priority: task.priority,
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleUpdate = (e) => {
    e.preventDefault();

    if (!formData.title.trim() || !formData.description.trim()) {
      alert("Please fill all fields.");
      return;
    }

    updateTask({
      ...task,
      title: formData.title.trim(),
      description: formData.description.trim(),
      priority: formData.priority,
    });

    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="modal card">
        <h2>Edit Task</h2>

        <form onSubmit={handleUpdate}>
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            className="input"
            placeholder="Task title"
          />

          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            className="input textarea"
            rows="4"
            placeholder="Task description"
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

          <div className="modal-actions">
            <button type="submit" className="btn btn-primary">
              Save Changes
            </button>
            <button type="button" className="btn btn-cancel" onClick={onClose}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditTaskModal;