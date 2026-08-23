import React from "react";
import TaskEmpty from "./TaskEmpty";
import TaskCard from "./TaskCard";
// Chọn trạng thái trống hoặc chuyển danh sách đã lọc thành các thẻ.
const TaskList = ({ filterTasks, filter,handleTaskChanged}) => {
  if (!filterTasks || filterTasks.length === 0) {
    return <TaskEmpty filter={filter} />;
  }
  return (
    // Duy trì khoảng cách đồng nhất giữa các thẻ nhiệm vụ.
    <div className="space-y-3">
      {filterTasks.map((task, index) => (
        <TaskCard key={task.id ?? index} task={task} index={index} handleTaskChanged={handleTaskChanged} />
      ))}
    </div>
  );
};

export default TaskList;
