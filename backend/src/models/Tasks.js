import moongose from "mongoose";
// Khai báo các trường, trạng thái hợp lệ và timestamp tự động của nhiệm vụ.
const taskSchema = new moongose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    status: {
      type: String,
      enum: ["active", "completed"],
      default: "active",
    },
    completedAt: {
      type: Date,
      default: null,
    },
  },
  {
    timestamps: true,
  },
);

// Tạo model Task để controller thực hiện các thao tác dữ liệu.
const Task = moongose.model("Task", taskSchema);

export default Task;
