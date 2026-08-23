import express from "express";
import {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
} from "../controller/tasksController.js";
// Ánh xạ các endpoint REST tới handler tương ứng trong task controller.
const router = express.Router();
router.get("/", getTasks);

router.post("/", createTask);

router.put("/:id", updateTask);

router.delete("/:id", deleteTask);
export default router;
