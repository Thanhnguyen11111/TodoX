import Task from "../models/Tasks.js";

// Trả về nhiệm vụ theo thời gian tạo cùng tổng số theo trạng thái.
export const getTasks = async (req, res) => {
  const { filter = "today" } = req.query;
  const now = new Date();
  let startDate;
  switch (filter) {
    case "today":
      startDate = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      break;
    case "week":
      const mondayDate =
        now.getDate() - (now.getDay() - 1) - (now.getDay() === 0 ? 7 : 0);
      startDate = new Date(now.getFullYear(), now.getMonth(), mondayDate);
      break;
    case "month":
      startDate = new Date(now.getFullYear(), now.getMonth(), 1);
      break;
    case "year":
      startDate = new Date(now.getFullYear(), 0, 1);
      break;
    case "all":
    default: {
      startDate = null;
    }
  }
  const query = startDate ? { createdAt: { $gte: startDate } } : {};
  try {
    const result = await Task.aggregate([
      {
        $match: query,
      },
      {
        $facet: {
          tasks: [{ $sort: { createdAt: -1 } }],
          activeCount: [{ $match: { status: "active" } }, { $count: "count" }],
          completedCount: [
            { $match: { status: "completed" } },
            { $count: "count" },
          ],
        },
      },
    ]);
    const tasks = result[0].tasks;
    const activeCount = result[0].activeCount[0]?.count || 0;
    const completedCount = result[0].completedCount[0]?.count || 0;
    res.status(200).json({ tasks, activeCount, completedCount });
  } catch (err) {
    console.log("Lỗi khi gọi getTasks", err);
    res.status(500).json({ message: "Lỗi khi gọi getTasks" });
  }
};

// Kiểm tra và lưu nhiệm vụ mới từ nội dung request.
export const createTask = async (req, res) => {
  try {
    const { title, status } = req.body;
    const task = new Task({ title, status });
    const newTask = await task.save();
    res.status(201).json(newTask);
  } catch (err) {
    console.log("Lỗi khi gọi createTask", err);
    res.status(500).json({ message: "Lỗi khi gọi createTask" });
  }
};

// Cập nhật các trường được phép sửa và báo lỗi nếu nhiệm vụ không tồn tại.
export const updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const { title, status, completedAt } = req.body;
    const task = await Task.findByIdAndUpdate(
      id,
      { title, status, completedAt },
      { returnDocument: "after" },
    );
    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }
    res.status(200).json(task);
  } catch (err) {
    console.log("Lỗi khi gọi updateTask", err);
    res.status(500).json({ message: "Lỗi khi gọi updateTask" });
  }
};

// Xóa nhiệm vụ theo id của document trong MongoDB.
export const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;
    await Task.findByIdAndDelete(id);
    res.status(200).json({ message: "Task deleted successfully" });
  } catch (err) {
    console.log("Lỗi khi gọi deleteTask", err);
    res.status(500).json({ message: "Lỗi khi gọi deleteTask" });
  }
};
