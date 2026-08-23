import React, { useState } from "react";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "./input";
import { Button } from "./button";
import { Plus } from "lucide-react";
import axios from "axios";
import { toast } from "sonner";
// Nhận tiêu đề nhiệm vụ và gửi nhiệm vụ mới tới backend.
const AddTasks = ({ handleNewTaskEdit }) => {
  const [newTaskTitle, setNewTaskTitle] = useState("");
  // Kiểm tra tiêu đề, tạo nhiệm vụ rồi cập nhật lại danh sách ở component cha.
  const addTask = async () => {
    if (newTaskTitle.trim()) {
      try {
        await axios.post("http://localhost:5001/api/tasks", {
          title: newTaskTitle,
        });
        toast.success(`Nhiệm vụ ${newTaskTitle} đã được thêm vào`);
        handleNewTaskEdit();
      } catch (error) {
        console.error("Lỗi xảy ra khi thêm nhiệm vụ mới", error);
        toast.error("Lỗi xảy ra khi thêm nhiệm vụ mới");
      }
      setNewTaskTitle("");
    } else {
      toast.error("Bạn cần nhập nội dung nhiệm vụ");
    }
  };
  // Cho phép phím Enter thực hiện thao tác giống nút thêm.
  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      addTask();
    }
  };
  return (
    <div>
      {/* Ô nhập tiêu đề và nút gửi nhiệm vụ. */}
      <Card className={"p-6 border-0 bg-gradient-card shadow-custom-lg"}>
        <div className=" flex flex-col gap-3 sm:flex-row">
          <Input
            value={newTaskTitle}
            type="text"
            placeholder="Cần phải làm gì"
            className="h-12 text-base bg-slate-50 sm:flex-1 border-border/50 focus:border-primary/50 focus:ring-primary/20"
            onChange={(e) => setNewTaskTitle(e.target.value)}
            onKeyPress={handleKeyPress}
          />
          <Button
            variant="gradient"
            size="xl"
            className="px-6 bg-amber-400"
            onClick={addTask}
            disabled={!newTaskTitle.trim()}
          >
            <Plus className="size-5" /> Thêm
          </Button>
        </div>
      </Card>
    </div>
  );
};

export default AddTasks;
