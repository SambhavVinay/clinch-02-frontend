"use client";

import { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import axios from "axios";
import { useRouter } from "next/navigation";
import { Trash2, Plus, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";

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
      const res = await axios.get("https://ijgwqdiuyweofdd-clinch-backend-02.hf.space/api/tasks");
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
      const res = await axios.post("https://ijgwqdiuyweofdd-clinch-backend-02.hf.space/api/tasks", { title: newTaskTitle });
      setTasks([res.data, ...tasks]);
      setNewTaskTitle("");
    } catch (err) {
      console.error("Failed to add task", err);
    }
  };

  const toggleTask = async (task: Task) => {
    try {
      const res = await axios.put(`https://ijgwqdiuyweofdd-clinch-backend-02.hf.space/api/tasks/${task._id}`, {
        isCompleted: !task.isCompleted,
      });
      setTasks(tasks.map((t) => (t._id === task._id ? res.data : t)));
    } catch (err) {
      console.error("Failed to toggle task", err);
    }
  };

  const deleteTask = async (id: string) => {
    try {
      await axios.delete(`https://ijgwqdiuyweofdd-clinch-backend-02.hf.space/api/tasks/${id}`);
      setTasks(tasks.filter((t) => t._id !== id));
    } catch (err) {
      console.error("Failed to delete task", err);
    }
  };

  if (loading || isFetching) {
    return (
      <div className="min-h-[calc(100vh-4rem)] flex justify-center items-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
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
      <Card className="shadow-xl bg-card border-border/50 overflow-hidden">
        <CardHeader className="border-b border-border/50 bg-muted/20 pb-8">
          <CardTitle className="text-3xl font-bold">Task Dashboard</CardTitle>
          <CardDescription className="text-base mt-2">
            Manage your daily goals, track your progress.
          </CardDescription>

          <form onSubmit={addTask} className="mt-6 flex gap-3">
            <Input
              type="text"
              placeholder="What needs to be done?"
              value={newTaskTitle}
              onChange={(e) => setNewTaskTitle(e.target.value)}
              className="flex-1 bg-background"
            />
            <Button type="submit" disabled={!newTaskTitle.trim()} className="gap-2">
              <Plus className="w-4 h-4" /> Add
            </Button>
          </form>
        </CardHeader>

        <CardContent className="p-0">
          <div className="bg-muted/30 px-6 py-4 flex items-center justify-between border-b border-border/50">
            <div className="flex space-x-2">
              {(["all", "pending", "completed"] as const).map((f) => (
                <Button
                  key={f}
                  variant={filter === f ? "default" : "ghost"}
                  size="sm"
                  onClick={() => setFilter(f)}
                  className="capitalize"
                >
                  {f}
                </Button>
              ))}
            </div>
            <div className="text-sm text-muted-foreground font-medium">
              {tasks.filter((t) => !t.isCompleted).length} items left
            </div>
          </div>

          <ul className="divide-y divide-border/50">
            {filteredTasks.length > 0 ? (
              filteredTasks.map((task) => (
                <li key={task._id} className="group flex items-center justify-between px-6 py-4 hover:bg-muted/10 transition-colors">
                  <div className="flex items-center flex-1 cursor-pointer" onClick={() => toggleTask(task)}>
                    <Checkbox
                      checked={task.isCompleted}
                      onCheckedChange={() => toggleTask(task)}
                      className="mr-4 rounded-full w-5 h-5 data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground"
                    />
                    <span
                      className={`text-lg transition-all ${
                        task.isCompleted ? "text-muted-foreground line-through" : "text-foreground"
                      }`}
                    >
                      {task.title}
                    </span>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => deleteTask(task._id)}
                    className="opacity-0 group-hover:opacity-100 text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-all"
                    aria-label="Delete task"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </li>
              ))
            ) : (
              <div className="py-16 text-center text-muted-foreground">
                {filter === "all"
                  ? "You don't have any tasks yet. Add one above!"
                  : `No ${filter} tasks found.`}
              </div>
            )}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
