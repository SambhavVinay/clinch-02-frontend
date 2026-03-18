import { Router, Request, Response } from "express";
import Task from "../models/Task";
import { verifyToken, AuthRequest } from "../middleware/auth";

const router = Router();

// GET USER TASKS
router.get("/", verifyToken as any, async (req: AuthRequest, res: Response) => {
  try {
    const tasks = await Task.find({ userId: req.user?.id as string });
    res.status(200).json(tasks);
  } catch (err) {
    res.status(500).json(err);
  }
});

// CREATE TASK
router.post("/", verifyToken as any, async (req: AuthRequest, res: Response) => {
  try {
    const newTask = new Task({ ...req.body, userId: req.user?.id });
    const savedTask = await newTask.save();
    res.status(200).json(savedTask);
  } catch (err) {
    res.status(500).json(err);
  }
});

// UPDATE (Toggle Complete or Edit)
router.put("/:id", verifyToken as any, async (req: AuthRequest, res: Response) => {
  try {
    // Check if task exists and belongs to user
    const task = await Task.findById(req.params.id);
    if (!task) {
       res.status(404).json({ message: "Task not found" });
       return;
    }
    if (task.userId.toString() !== req.user?.id) {
       res.status(401).json({ message: "Not authorized" });
       return;
    }

    const updatedTask = await Task.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true },
    );
    res.status(200).json(updatedTask);
  } catch (err) {
    res.status(500).json(err);
  }
});

// DELETE TASK
router.delete("/:id", verifyToken as any, async (req: AuthRequest, res: Response) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) {
       res.status(404).json({ message: "Task not found" });
       return;
    }
    if (task.userId.toString() !== req.user?.id) {
       res.status(401).json({ message: "Not authorized" });
       return;
    }
    await Task.findByIdAndDelete(req.params.id);
    res.status(200).json("Task deleted");
  } catch (err) {
    res.status(500).json(err);
  }
});

export default router;
