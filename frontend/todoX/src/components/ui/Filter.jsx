import React from "react";
import { Badge } from "./badge";
import { FilterType } from "@/lib/data";
import { Button } from "./button";
import { FilterIcon } from "lucide-react";

const Filter = ({
  completedTasksCount,
  activeTasksCount,
  filter,
  setFilter,
}) => {
  // Hiển thị số lượng tổng hợp cùng các nút bộ lọc.
  return (
    <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
      <div className="flex gap-3">
        <Badge
          variant="secondary"
          className="bg-white/50 text-accent-foreground border-info/20"
        >
          {activeTasksCount} {FilterType.active}
        </Badge>
        <Badge
          variant="secondary"
          className="bg-white/50 text-success border-success/20"
        >
          {completedTasksCount} {FilterType.completed}
        </Badge>
      </div>
      <div className="flex flex-col gap-2 sm:flex-row">
        {Object.keys(FilterType).map((type) => (
          <Button
            key={type}
            variant={filter === type ? "gradient" : "ghost"}
            size="sm"
            className="capitalize"
            onClick={() => setFilter(type)}
          >
            <FilterIcon className="size-4" />
            {FilterType[type]}
          </Button>
        ))}
      </div>
    </div>
  );
};

export default Filter;
