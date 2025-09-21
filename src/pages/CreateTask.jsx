import React from "react";
import TaskForm from "../components/TaskForm";

export default function CreateTask({ onCreate }) {
  const initial = { id: "t_" + Date.now(), title: "", description: "", priority: "", status: "todo", createdAt: Date.now() };
  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Create Task</h2>
      <TaskForm onSave={onCreate} initial={initial} />
    </div>
  );
}
