import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "./button";

const TaskListPagination = ({ currentPage, totalPages, onPageChange }) => {
  // Ẩn điều khiển khi toàn bộ nhiệm vụ chỉ nằm trên một trang.


  // Tạo danh sách số trang để người dùng chuyển tới trang bất kỳ.
  const pageNumbers = Array.from(
    { length: totalPages },
    (_, index) => index + 1,
  );

  return (
    <nav className="flex items-center gap-1" aria-label="Phân trang nhiệm vụ">
      <Button
        variant="ghost"
        size="icon"
        aria-label="Trang trước"
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
      >
        <ChevronLeft className="size-4" />
      </Button>
      {pageNumbers.map((page) => (
        <Button
          key={page}
          variant={currentPage === page ? "gradient" : "ghost"}
          size="sm"
          aria-current={currentPage === page ? "page" : undefined}
          aria-label={`Trang ${page}`}
          onClick={() => onPageChange(page)}
        >
          {page}
        </Button>
      ))}
      <Button
        variant="ghost"
        size="icon"
        aria-label="Trang sau"
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(currentPage + 1)}
      >
        <ChevronRight className="size-4" />
      </Button>
    </nav>
  );
};

export default TaskListPagination;
