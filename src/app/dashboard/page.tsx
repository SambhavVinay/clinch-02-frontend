"use client";

import { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import axios from "axios";
import { useRouter } from "next/navigation";
import { CheckCircle2, Circle, Trash2, Plus, Loader2 } from "lucide-react";

interface Task {
  _id: string;
  title: string;
  isCompleted: boolean;
  createdAt: string;
}

export default function Dashboard() {
  const { user, loading } = useAuth();
  const router = useRouter();
  
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTaskTitle, setNewTaskTitle] = useState("");
  const [filter, setFilter] = useState<"all" | "pending" | "completed">("all");
  const [isFetching, setIsFetching] = useState(true);

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
    } else if (user) {
      fetchTasks();
    }
  }, [user, loading, router]);

  const fetchTasks = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/tasks");
      setTasks(res.data);
    } catch (err) {
      console.error("Failed to fetch tasks", err);
    } finally {
      setIsFetching(false);
    }
  };

  const addTask = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    try {
      const res = await axios.post("http://localhost:5000/api/tasks", { title: newTaskTitle });
      setTasks([res.data, ...tasks]);
      setNewTaskTitle("");
    } catch (err) {
      console.error("Failed to add task", err);
    }
  };

  const toggleTask = async (task: Task) => {
    try {
      const res = await axios.put(`http://localhost:5000/api/tasks/${task._id}`, {
        isCompleted: !task.isCompleted,
      });
      setTasks(tasks.map((t) => (t._id === task._id ? res.data : t)));
    } catch (err) {
      console.error("Failed to toggle task", err);
    }
  };

  const deleteTask = async (id: string) => {
    try {
      await axios.delete(`http://localhost:5000/api/tasks/${id}`);
      setTasks(tasks.filter((t) => t._id !== id));
    } catch (err) {
      console.error("Failed to delete task", err);
    }
  };

  if (loading || isFetching) {
    return (
      <div className="min-h-[calc(100vh-4rem)] flex justify-center items-center">
        <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
      </div>
    );
  }

  const filteredTasks = tasks.filter((t) => {
    if (filter === "completed") return t.isCompleted;
    if (filter === "pending") return !t.isCompleted;
    return true;
  });

  return (
    <div className="max-w-4xl mx-auto py-10 px-4 sm:px-6 lg:px-8">
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="p-6 sm:p-8 border-b border-gray-200">
          <h1 className="text-2xl font-bold text-gray-900">Task Dashboard</h1>
          <p className="mt-2 text-sm text-gray-500">
            Manage your daily goals, track your progress.
          </p>

          <form onSubmit={addTask} className="mt-6 flex gap-3">
            <input
              type="text"
              className="flex-1 rounded-md border border-gray-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="What needs to be done?"
              value={newTaskTitle}
              onChange={(e) => setNewTaskTitle(e.target.value)}
            />
            <button
              type="submit"
              disabled={!newTaskTitle.trim()}
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-50 transition-colors"
            >
              <Plus className="w-5 h-5 mr-1" />
              Add
            </button>
          </form>
        </div>

        <div className="bg-gray-50 px-6 py-4 border-b border-gray-200 flex items-center justify-between sm:px-8">
          <div className="flex space-x-2">
            {(["all", "pending", "completed"] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-3 py-1 rounded-full text-sm font-medium capitalize transition-colors ${
                  filter === f
                    ? "bg-blue-100 text-blue-700"
                    : "text-gray-500 hover:bg-gray-200"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
          <div className="text-sm text-gray-500">
            {tasks.filter((t) => !t.isCompleted).length} items left
          </div>
        </div>

        <ul className="divide-y divide-gray-200 bg-white">
          {filteredTasks.length > 0 ? (
            filteredTasks.map((task) => (
              <li key={task._id} className="group flex items-center justify-between px-6 py-4 sm:px-8 hover:bg-gray-50 transition-colors">
                <div className="flex items-center flex-1 cursor-pointer" onClick={() => toggleTask(task)}>
                  <button className="mr-4 text-gray-400 hover:text-blue-500 focus:outline-none transition-colors">
                    {task.isCompleted ? (
                      <CheckCircle2 className="w-6 h-6 text-green-500" />
                    ) : (
                      <Circle className="w-6 h-6" />
                    )}
                  </button>
                  <span
                    className={`text-lg transition-all ${
                      task.isCompleted ? "text-gray-400 line-through" : "text-gray-900"
                    }`}
                  >
                    {task.title}
                  </span>
                </div>
                <button
                  onClick={() => deleteTask(task._id)}
                  className="opacity-0 group-hover:opacity-100 text-gray-400 hover:text-red-500 focus:outline-none transition-all"
                  aria-label="Delete task"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </li>
            ))
          ) : (
            <div className="py-12 text-center text-gray-500">
              {filter === "all"
                ? "You don't have any tasks yet. Add one above!"
                : `No ${filter} tasks found.`}
            </div>
          )}
        </ul>
      </div>
    </div>
  );
}
