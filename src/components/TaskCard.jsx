import React, { useState } from "react";
import { useTasks } from "../context/TaskContext";
import EditTaskModal from "./EditTaskModal";

function TaskCard({ task }) {
  const { deleteTask } = useTasks();
  const [isEditing, setIsEditing] = useState(false);

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString();
  };

  const getPriorityClass = (priority) => {
    if (priority === "High") return "badge high";
    if (priority === "Medium") return "badge medium";
    return "badge low";
  };

  return (
    <>
      <div className="task-card card">
        <div className="task-card-top">
          <div>
            <h3>{task.title}</h3>
            <p className="task-date">Created: {formatDate(task.createdAt)}</p>
          </div>
          <span className={getPriorityClass(task.priority)}>{task.priority}</span>
        </div>

        <p className="task-description">{task.description}</p>

        <div className="task-actions">
          <button className="btn btn-edit" onClick={() => setIsEditing(true)}>
            Edit
          </button>
          <button className="btn btn-delete" onClick={() => deleteTask(task.id)}>
            Delete
          </button>
        </div>
      </div>

      {isEditing && (
        <EditTaskModal task={task} onClose={() => setIsEditing(false)} />
      )}
    </>
  );
}

export default TaskCard;