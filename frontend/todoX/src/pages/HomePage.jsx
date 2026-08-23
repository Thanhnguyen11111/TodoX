import React, { useEffect, useState } from "react";
import Header from "@/components/ui/Header.jsx";
import AddTasks from "@/components/ui/AddTasks.jsx";
import DateTimeFilter from "@/components/ui/DateTimeFilter.jsx";
import Filter from "@/components/ui/Filter.jsx";
import TaskList from "@/components/ui/TaskList.jsx";
import TaskListPagination from "@/components/ui/TaskListPagination.jsx";
import axios from "axios";
import { toast } from "sonner";
const TASKS_PER_PAGE = 3;

const HomePage = () => {
  // Lưu dữ liệu từ máy chủ và bộ lọc hiện tại trong state của trang.
  const [taskBuffer, setTaskBuffer] = useState([]);
  const [activeTaskCount, setActiveTaskCount] = useState(0);
  const [completedTaskCount, setCompletedTaskCount] = useState(0);
  const [filter, setFilter] = useState("all");
  const [dateQuery, setDateQuery] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  // Tải danh sách nhiệm vụ khi trang được hiển thị lần đầu.
  useEffect(() => {
    fetchTasks();
  }, []);
  const fetchTasks = async () => {
    // Lấy danh sách nhiệm vụ và các số liệu tổng hợp trong một request.
    try {
      const res = await axios.get("http://localhost:5001/api/tasks");
      setTaskBuffer(res.data.tasks);
      setActiveTaskCount(res.data.activeCount);
      setCompletedTaskCount(res.data.completedCount);
      console.log(res.data);
    } catch (error) {
      console.error("Lỗi xảy ra khi truy xuất tasks", error);
      toast.error("Lỗi xảy ra khi truy xuất tasks");
    }
  };

  // Lọc nhiệm vụ theo trạng thái và khoảng thời gian đã chọn.
  const filteredTask = taskBuffer.filter((task) => {
    const matchesStatus = filter === "all" || task.status === filter;

    if (!matchesStatus || dateQuery === "all") {
      return matchesStatus;
    }

    const taskDate = new Date(task.createdAt);
    const now = new Date();
    const startOfToday = new Date(
      now.getFullYear(),
      now.getMonth(),
      now.getDate(),
    );
    const startOfWeek = new Date(startOfToday);
    startOfWeek.setDate(startOfToday.getDate() - startOfToday.getDay());
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const startOfYear = new Date(now.getFullYear(), 0, 1);

    switch (dateQuery) {
      case "today":
        return taskDate >= startOfToday;
      case "week":
        return taskDate >= startOfWeek;
      case "month":
        return taskDate >= startOfMonth;
      case "year":
        return taskDate >= startOfYear;
      default:
        return true;
    }
  });

  // Chỉ hiển thị số nhiệm vụ thuộc trang hiện tại.
  const totalPages = Math.max(
    1,
    Math.ceil(filteredTask.length / TASKS_PER_PAGE),
  );
  const paginatedTasks = filteredTask.slice(
    (currentPage - 1) * TASKS_PER_PAGE,
    currentPage * TASKS_PER_PAGE,
  );

  // Đưa về trang đầu khi người dùng thay đổi một bộ lọc.
  useEffect(() => {
    setCurrentPage(1);
  }, [filter, dateQuery]);

  // Tránh giữ trang hiện tại vượt quá số trang sau khi dữ liệu thay đổi.
  useEffect(() => {
    setCurrentPage((page) => Math.min(page, totalPages));
  }, [totalPages]);
  // Component con gọi hàm này sau khi tạo hoặc thay đổi nhiệm vụ.
  const handleTaskChanged = () => {
    fetchTasks();
  };
  return (
    <div className="min-h-screen w-full relative">
      {/* Lớp nền của trang. */}
      <div
        className="absolute inset-0 z-0"
        style={{
          background:
            "radial-gradient(125% 125% at 50% 10%, #fff 40%, #7c3aed 100%)",
        }}
      />
      {/* Nội dung chính để quản lý nhiệm vụ. */}
      <div className="container pt-8 mx-auto relative z-10">
        <div className="w-full max-w-2xl p-6 mx-auto space-y-6">
          <Header />
          <AddTasks handleNewTaskEdit={handleTaskChanged} />
          <Filter
            filter={filter}
            setFilter={setFilter}
            activeTasksCount={activeTaskCount}
            completedTasksCount={completedTaskCount}
          />
          <TaskList
            filter={filter}
            filterTasks={paginatedTasks}
            handleTaskChanged={handleTaskChanged}
          />
          <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
            <TaskListPagination
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
            <DateTimeFilter dateQuery={dateQuery} setDateQuery={setDateQuery} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
