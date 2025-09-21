import React from "react";
import { Link } from "react-router-dom";

export default function Home({ tasks }) {
  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">All Tasks</h2>
      <table className="w-full table-auto border-collapse">
        <thead>
          <tr className="bg-gray-100 text-left">
            <th className="p-2">Title</th>
            <th className="p-2">Priority</th>
            <th className="p-2">Status</th>
            <th className="p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {tasks.length === 0 ? (
            <tr><td colSpan="4" className="p-4 text-center text-gray-500">No tasks yet</td></tr>
          ) : tasks.map((t) => (
            <tr key={t.id} className="border-t">
              <td className="p-2">{t.title}</td>
              <td className="p-2">{t.priority}</td>
              <td className="p-2">{t.status}</td>
              <td className="p-2 space-x-2">
                <Link to={`/edit/${t.id}`} className="text-blue-600 underline">Edit</Link>
                <Link to={`/view/${t.id}`} className="text-green-600 underline">View</Link>
                <Link to={`/delete/${t.id}`} className="text-red-600 underline">Delete</Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
