import React, { useEffect } from "react";
import useForm from "../hooks/useForm";
import { useNavigate } from "react-router-dom";

export default function TaskForm({ initial, onSave }) {
  const navigate = useNavigate();

  const validate = (vals) => {
    const e = {};
    if (!vals.title || vals.title.length < 3) e.title = "Title must be at least 3 chars";
    if (!["low", "medium", "high"].includes(vals.priority)) e.priority = "Pick a priority";
    if (!vals.status) e.status = "Select status";
    return e;
  };

  const { values, setValues, errors, handleChange } = useForm(initial, validate);

  useEffect(() => setValues(initial), [initial]);

  function submit(e) {
    e.preventDefault();
    const errs = validate(values);
    if (Object.keys(errs).length) {
      alert(Object.values(errs).join("\n"));
      return;
    }
    onSave(values);
    navigate("/");
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <div>
        <label className="block text-sm">Title</label>
        <input
          name="title"
          value={values.title}
          onChange={handleChange}
          className="border px-3 py-2 rounded w-full"
        />
        {errors.title && <p className="text-red-600 text-xs">{errors.title}</p>}
      </div>
      <div>
        <label className="block text-sm">Description</label>
        <textarea
          name="description"
          value={values.description}
          onChange={handleChange}
          className="border px-3 py-2 rounded w-full"
        />
      </div>
      <div className="flex gap-4">
        <div>
          <label className="block text-sm">Priority</label>
          <select
            name="priority"
            value={values.priority}
            onChange={handleChange}
            className="border px-3 py-2 rounded"
          >
            <option value="">Select</option>
            <option value="low">Low</option>
            <option value="medium">Medium</option>
            <option value="high">High</option>
          </select>
        </div>
        <div>
          <label className="block text-sm">Status</label>
          <select
            name="status"
            value={values.status}
            onChange={handleChange}
            className="border px-3 py-2 rounded"
          >
            <option value="">Select</option>
            <option value="todo">To Do</option>
            <option value="inprogress">In Progress</option>
            <option value="done">Done</option>
          </select>
        </div>
      </div>
      <div className="flex gap-2">
        <button className="bg-blue-600 text-white px-4 py-2 rounded">Save</button>
        <button type="button" onClick={() => navigate("/")} className="px-4 py-2 border rounded">Cancel</button>
      </div>
    </form>
  );
}
