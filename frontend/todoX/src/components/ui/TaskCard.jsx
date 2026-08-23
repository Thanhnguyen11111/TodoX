import React, { useState } from "react";
import { Card } from "./card";
import { cn } from "@/lib/utils";
import { Button } from "./button";
import {
  Calendar,
  CheckCircle2,
  Circle,
  SquarePen,
  Trash2,
} from "lucide-react";
import { Input } from "./input";
import axios from "axios";
import { toast } from "sonner";
// Hiển thị một nhiệm vụ cùng trạng thái, thời gian và các thao tác.
const TaskCard = ({ task, index, handleTaskChanged }) => {
  // Dành cờ này cho luồng chỉnh sửa trực tiếp trong tương lai.
  const [isEditting, setIsEditting] = useState(false);
  const [updateTaskTitle, setUpdateTaskTitle] = useState(task.title || "");
  const deleteTask = async (taskId) => {
    try {
      await axios.delete(`http://localhost:5001/api/tasks/${taskId}`);
      toast.success("Nhiệm vụ đẫ xóa");
      handleTaskChanged();
    } catch (error) {
      console.error("Lỗi xảy ra khi xóa task", error);
      toast.error("Lỗi xảy ra khi xóa task");
    }
  };
  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      updateTask();
    }
  };

  const updateTask = async () => {
    try {
      setIsEditting(false);
      await axios.put(`http://localhost:5001/api/tasks/${task._id}`, {
        title: updateTaskTitle,
      });
      toast.success(` Nhiệm vụ đã đổi thành ${updateTaskTitle}`);
      handleTaskChanged();
    } catch (error) {
      console.error("Lỗi xảy ra khi update task", error);
      toast.error("Lỗi xảy ra khi update task");
    }
  };
  const toggleTaskCompleted = async () => {
    try {
      if (task.status === "active") {
        await axios.put(`http://localhost:5001/api/tasks/${task._id}`, {
          status: "completed",
          completedAt: new Date().toISOString(),
        });
        toast.success(`Nhiệm vụ ${task.title} đã hoàn thành`);
      } else {
        await axios.put(`http://localhost:5001/api/tasks/${task._id}`, {
          status: "active",
          completedAt: null,
        });
        toast.success(`Nhiệm vụ ${task.title} đã đổi sang chưa hoàn thành`);

      }
      handleTaskChanged()
    } catch (error) {
        console.error("Lỗi xảy ra khi đổi  task", error);
      toast.error("Lỗi xảy ra khi xóa task");
    }
  };
  return (
    <Card
      className={cn(
        "p-4 bg-gradient-card border-0 hover:shadow-lg transition-all duration-200 animate-fade-in group",
        task.status === "completed" && "opacity-75",
      )}
      style={{ animationDelay: `${index * 50}ms` }}
    >
      {/* Nút đổi trạng thái và thông tin nhiệm vụ. */}
      <div className="flex items-center gap-4">
        <Button
          variant="ghost"
          size="icon"
          className={cn(
            "shrink-0 size-8 rounded-full transition-all duration-200",
            task.status == "completed"
              ? "text-success hover:text-success/80"
              : "text-muted-foreground hover:text-primary",
          )}
          onClick={toggleTaskCompleted}
        >
          {task.status === "completed" ? (
            <CheckCircle2 className="size-5" />
          ) : (
            <Circle className="size-5" />
          )}
        </Button>
        <div className="flex-1 min-w-0">
          {isEditting ? (
            <Input
              placeholder="cần phải làm gì"
              className="flex-1 h-12 text-base  border-border/50 focus:border-primary/50 focus:ring-primary/20"
              value={updateTaskTitle}
              onChange={(e) => setUpdateTaskTitle(e.target.value)}
              onKeyPress={handleKeyPress}
              onBlur={() => {
                setIsEditting(false);
                setUpdateTaskTitle(task.title || "");
              }}
            />
          ) : (
            <p
              className={cn(
                "text-base transition-all duration-200",
                task.status === "completed"
                  ? "line-through text-muted-foreground"
                  : "text-foreground",
              )}
            >
              {task.title}{" "}
            </p>
          )}
          <div className="flex items-center gap-2 mt-1">
            <Calendar className="size-3 text-muted-foreground" />
            <span className="text-xs text-muted-foreground">
              {" "}
              {new Date(task.createdAt).toLocaleString()}
            </span>
            {task.completedAt && (
              <>
                <span className="text-xs text-muted-foreground">-</span>
                <Calendar className="size-3 text-muted-foreground" />
                <span className="text-xs text-muted-foreground">
                  {" "}
                  {new Date(task.completedAt).toLocaleString()}
                </span>
              </>
            )}
          </div>
        </div>
        {/* Các thao tác xuất hiện khi di chuột lên thẻ nhiệm vụ. */}
        <div className="hidden gap-2 group-hover:inline-flex animate-slide-up">
          <Button
            variant="ghost"
            size="icon"
            className="shrink-0 transition-colors size-8 text-muted-foreground hover:text-info"
            onClick={() => {
              setIsEditting(true);
              setUpdateTaskTitle(task.title || " ");
            }}
          >
            <SquarePen className="size-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="shrink-0 transition-colors size-8 text-muted-foreground hover:text-info"
            onClick={() => deleteTask(task._id)}
          >
            <Trash2 className="size-4" />
          </Button>
        </div>
      </div>
    </Card>
  );
};

export default TaskCard;
