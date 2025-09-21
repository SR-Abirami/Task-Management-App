import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import CreateTask from "./pages/CreateTask";
import EditTask from "./pages/EditTask";
import DeleteTask from "./pages/DeleteTask";
import ViewTask from "./pages/ViewTask";
import useLocalStorage from "./hooks/useLocalStorage";

export default function App() {
  const [tasks, setTasks] = useLocalStorage("tm_tasks_v2", []);

  function createTask(task) {
    setTasks((prev) => [{ ...task }, ...prev]);
  }
  function updateTask(task) {
    setTasks((prev) => prev.map((t) => (t.id === task.id ? task : t)));
  }
  function deleteTask(id) {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home tasks={tasks} />} />
          <Route path="/create" element={<CreateTask onCreate={createTask} />} />
          <Route path="/edit/:id" element={<EditTask tasks={tasks} onUpdate={updateTask} />} />
          <Route path="/delete/:id" element={<DeleteTask tasks={tasks} onDelete={deleteTask} />} />
          <Route path="/view/:id" element={<ViewTask tasks={tasks} />} />
          <Route path="*" element={<div className="p-6">Not Found. <Link to="/" className="text-blue-600 underline">Go Home</Link></div>} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}



