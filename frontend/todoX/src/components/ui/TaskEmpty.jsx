import React from "react";
import { Card } from "./card";
import { Circle } from "lucide-react";

const TaskEmpty = ({ filter }) => {
  // Giải thích lý do bộ lọc hiện tại không có nhiệm vụ hiển thị.
  return (
    <Card className="p-8 text-center border-0 bg-gradient-card shadow-custom-md">
      <div className="space-y-3">
        <Circle className="mx-auto size-12 text-muted-foreground" />
        <div>
          <h3 className="font-medium text-foreground">
            {filter === "active"
              ? "Không có nhiệm nào đang làm"
              : filter === "comppleted"
                ? "Chưa có nhiệm vụ nào hoành thành"
                : "Chưa có nhiệm vụ"}
          </h3>
          <p className="text-sm text-muted-foreground">
            {filter === "all"
              ? "thêm nhiệm vụ để bắt đầu "
              : ` Chuyển sang "tất cả" để thấy nhiệm vụ ${filter === "active" ? "đã hoàn thành" : "đang làm"}`}
          </p>
        </div>
      </div>
    </Card>
  );
};

export default TaskEmpty;
