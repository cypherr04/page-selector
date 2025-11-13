// components/PageSelector.tsx
"use client";

import { useState } from "react";
import CustomCheckbox from "./CustomCheckbox"; // <-- import here

const pages: string[] = ["Page 1", "Page 2", "Page 3", "Page 4"];

export default function PageSelector() {
  const [selectedPages, setSelectedPages] = useState<string[]>([]);

  const handleToggle = (page: string) => {
    setSelectedPages((prev) =>
      prev.includes(page) ? prev.filter((p) => p !== page) : [...prev, page]
    );
  };

  const handleSelectAll = () => {
    setSelectedPages((prev) =>
      prev.length === pages.length ? [] : [...pages]
    );
  };

  const handleDone = () => {
    alert(`Selected pages: ${selectedPages.join(", ")}`);
  };

  return (
    <div
      className="
        absolute flex flex-col items-start
        w-[370px] h-[326px] left-[104px] top-[85px]
        bg-white border border-[#EEEEEE] rounded-[6px]
        shadow-[0_0_4px_rgba(20,20,20,0.1),0_8px_15px_rgba(20,20,20,0.12)]
        pt-[10px] pb-[10px] box-border
      "
    >
      {/* All Pages */}
      <div
        className="flex items-center w-full px-[22px] h-[42px] cursor-pointer"
        onClick={handleSelectAll}
        role="button"
        aria-pressed={selectedPages.length === pages.length}
      >
        <CustomCheckbox checked={selectedPages.length === pages.length} />

        <span className="ml-2 text-[#1F2128] font-montserrat font-normal text-[14px] leading-[130%] tracking-[0px] align-middle">
          All pages
        </span>
      </div>

      {/* Separator */}
      <div className="w-[340px] border-t border-[#CDCDCD] h-px mx-[15px] my-4" />

      {/* Pages List */}
      <div className="flex flex-col w-full h-[164px] overflow-y-auto">
        {pages.map((page) => (
          <div
            key={page}
            className="flex items-center w-full px-[22px] h-[42px] cursor-pointer"
            onClick={() => handleToggle(page)}
            role="button"
            aria-pressed={selectedPages.includes(page)}
          >
            <CustomCheckbox checked={selectedPages.includes(page)} />

            <span className="ml-2 text-[#1F2128] font-montserrat font-normal text-[14px] leading-[130%] tracking-[0px] align-middle">
              {page}
            </span>
          </div>
        ))}
      </div>

      {/* Separator */}
      <div className="w-[340px] border-t border-[#CDCDCD] h-px mx-[15px] my-4" />

      {/* Done Button */}
      <div className="w-full flex justify-center">
        <button
          onClick={handleDone}
          className="
            w-[340px] h-[40px] bg-[#FFCE22] hover:bg-[#FFD84D] 
            text-[#1F2128] font-montserrat font-normal text-[14px] leading-[130%]
            tracking-[0px] align-middle rounded-[4px]
            flex items-center justify-center
            px-[20px] py-[10px] gap-[10px]
            transition-colors duration-200
          "
        >
          Done
        </button>
      </div>
    </div>
  );
}
