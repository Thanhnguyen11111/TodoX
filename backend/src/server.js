import express from "express";
import taskRoute from "./route/tasksRouters.js";
import connectDB from "./config/db.js";
import dotenv from "dotenv";
import cors from "cors";
dotenv.config();

// Cấu hình cổng HTTP và tạo ứng dụng Express.
const PORT = process.env.PORT || 5001;
const app = express();

app.use(express.json());
// Đăng ký quyền truy cập từ frontend và các route nhiệm vụ.
app.use(cors({ origin: "http://localhost:5173" }));
app.use("/api/tasks", taskRoute);
// Chỉ nhận request sau khi kết nối MongoDB thành công.
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
});
