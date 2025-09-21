import React from "react";
import { useParams } from "react-router-dom";
import TaskForm from "../components/TaskForm";

export default function EditTask({ tasks, onUpdate }) {
  const { id } = useParams();
  const task = tasks.find((t) => t.id === id);
  if (!task) return <div className="text-red-600">Task not found</div>;
  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Edit Task</h2>
      <TaskForm onSave={onUpdate} initial={task} />
    </div>
  );
}
