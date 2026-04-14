import React, { useEffect, useState } from "react";

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const apiUrl = "http://127.0.0.1:8000/api/tasks/";

  const fetchTasks = async () => {
    const response = await fetch(apiUrl);
    const data = await response.json();
    setTasks(data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const addTask = async () => {
    if (!title.trim() || !description.trim()) return;

    await fetch(apiUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        title,
        description,
        completed: false,
      }),
    });

    setTitle("");
    setDescription("");
    fetchTasks();
  };

  const deleteTask = async (id) => {
    await fetch(`${apiUrl}${id}/`, {
      method: "DELETE",
    });

    fetchTasks();
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6 flex items-center justify-center">
      <div className="w-full max-w-3xl bg-white rounded-3xl shadow-xl p-8">
        <h1 className="text-3xl font-bold text-center mb-6">
          Student Task Manager
        </h1>

        <div className="grid gap-4 mb-6">
          <input
            type="text"
            placeholder="Enter task title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="border rounded-2xl p-3 outline-none"
          />

          <textarea
            placeholder="Enter task description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="border rounded-2xl p-3 outline-none h-28"
          />

          <button
            onClick={addTask}
            className="bg-black text-white rounded-2xl p-3"
          >
            Add Task
          </button>
        </div>

        <div className="grid gap-4">
          {tasks.map((task) => (
            <div
              key={task.id}
              className="border rounded-2xl p-4 shadow-sm flex justify-between items-start"
            >
              <div>
                <h2 className="text-xl font-semibold">{task.title}</h2>
                <p className="text-gray-600 mt-1">{task.description}</p>
              </div>

              <button
                onClick={() => deleteTask(task.id)}
                className="text-sm border px-3 py-2 rounded-xl"
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
