import React from "react";
import { useParams } from "react-router-dom";

export default function ViewTask({ tasks }) {
  const { id } = useParams();
  const task = tasks.find((t) => t.id === id);
  if (!task) return <div className="text-red-600">Task not found</div>;

  return (
    <div>
      <h2 className="text-xl font-semibold">{task.title}</h2>
      <p className="text-sm text-gray-600">{new Date(task.createdAt).toLocaleString()}</p>
      <div className="mt-4 space-y-2">
        <div><strong>Priority:</strong> {task.priority}</div>
        <div><strong>Status:</strong> {task.status}</div>
        <div><strong>Description:</strong><p>{task.description}</p></div>
      </div>
    </div>
  );
}
