import React from "react";
import { useNavigate, useParams } from "react-router-dom";

export default function DeleteTask({ tasks, onDelete }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const task = tasks.find((t) => t.id === id);

  if (!task) return <div className="text-red-600">Task not found</div>;

  function confirmDelete() {
    onDelete(id);
    navigate("/");
  }

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4 text-red-600">Delete Task</h2>
      <p>Are you sure you want to delete <strong>{task.title}</strong>?</p>
      <div className="mt-4 flex gap-2">
        <button onClick={confirmDelete} className="bg-red-600 text-white px-4 py-2 rounded">Delete</button>
        <button onClick={() => navigate("/")} className="px-4 py-2 border rounded">Cancel</button>
      </div>
    </div>
  );
}
