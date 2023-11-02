import React from "react";

import { cn } from "@/utils/shadcn";

import Icons from "./UserIcons";

interface PaginationProps {
  total?: number;
  currentPage: number;
  pageSize: number;
  onPageChange: (page: number) => void;
}

const Pagination = ({
  total = 1,
  currentPage,
  pageSize,
  onPageChange,
}: PaginationProps) => {
  const handlePageChange = (page: number) => {
    if (!page || page < 1 || page > Math.ceil(total / pageSize)) {
      return;
    }
    onPageChange(page);
  };

  return (
    <div className="flex items-center justify-center mt-4">
      <div
        className={cn(
          "text-white cursor-pointer",
          currentPage === 1 && "cursor-not-allowed",
        )}
        onClick={() => handlePageChange(currentPage - 1)}
      >
        {"<"}
      </div>
      <div className="flex items-center mx-2 text-white/[0.5]">
        <span className="mr-2">Page</span>
        <input
          className="w-10  text-center border-none text-black"
          value={currentPage}
          min={1}
          max={Math.ceil(total / pageSize)}
          onChange={(e) => handlePageChange(parseInt(e.target.value))}
        />
        <span className="ml-2">of {Math.ceil(total / pageSize)}</span>
      </div>
      <div
        className={cn(
          "text-white cursor-pointer",
          currentPage === Math.ceil(total / pageSize) && "cursor-not-allowed",
        )}
        onClick={() => handlePageChange(currentPage + 1)}
      >
        {">"}
      </div>
    </div>
  );
};

export default Pagination;
