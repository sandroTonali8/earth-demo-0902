import { useAtom } from "jotai";
import { useEffect, useMemo, useState } from "react";

import { Input } from "@/components/ui/input";
import { getLeftIconStatusAtom } from "@/globals/leftIconStatus";
import { cn } from "@/utils/shadcn";

import Icons from "../Icons";
import ActiveSubject from "./ActiveSubject";
import SubjectLi from "./SubjectLi";
import subjectList from "./chore";

const SubjectTool = () => {
  const [currentMode, setCurrentMode] = useState<"list" | "icon">("list");
  const [currentSubject, setCurrentSubject] = useState<string | null>(null);
  const [iconStatus] = useAtom(getLeftIconStatusAtom);

  const modeChange = () => {
    setCurrentMode(currentMode === "list" ? "icon" : "list");
  };

  const liClick = (name: string | null) => {
    setCurrentSubject(name);
  };

  const currentWidth = useMemo(() => {
    return currentSubject
      ? `w-[${currentMode === "list" ? "520px" : "444px"}]`
      : `w-[${currentMode === "list" ? "220px" : "144px"}]`;
  }, [currentSubject, currentMode]);

  return (
    <div
      className={cn(
        "flex overflow-hidden transition-all duration-300 ease-in-out",
        iconStatus === "expand" ? currentWidth : "w-0 border-none",
      )}
    >
      <div
        className={cn(
          "rounded-md border border-gray-200 border-opacity-25  p-3  bg-opacity-80 bg-[#142428CC]",
          currentMode === "list" ? "w-[13.75rem]" : "w-[9rem]",
        )}
      >
        <div className="flex justify-between">
          <Icons.Logo />
          <div className="cursor-pointer" onClick={modeChange}>
            {currentMode === "list" ? (
              <Icons.ListModeIcon />
            ) : (
              <Icons.IconMode />
            )}
          </div>
        </div>
        <Input
          type="search"
          placeholder="搜索学科"
          className="my-2 h-8 bg-[#142428BF] border border-gray-200 border-opacity-25"
        />
        <div
          className={cn(
            "mt-4 w-full	overflow-hidden	 h-[630px]",
            currentMode === "list" ? "block" : "hidden",
          )}
        >
          {subjectList.map((item) => (
            <SubjectLi
              data={item}
              currentSubject={currentSubject}
              liClick={liClick}
              key={item.name}
            />
          ))}
        </div>
        <div
          className={cn(
            "grid grid-cols-2 gap-4 mt-4 w-full	overflow-hidden text-white",
            currentMode === "icon" ? "grid" : "hidden",
          )}
        >
          {subjectList.map((item) => (
            <div
              key={item.name}
              className={cn(
                "w-[50px] h-[50px] transition-all duration-300 flex items-center justify-center  rounded-md  cursor-pointer",
                item.number === 0 ? "bg-white/[0.08]" : "bg-white/[0.15]",
                item.name === currentSubject && "bg-[#F05A28]",
              )}
              onClick={() => liClick(item.number ? item.name : null)}
            >
              {item.icon({
                style: { opacity: `${item.number === 0 ? 0.4 : 1}` },
              })}
            </div>
          ))}
        </div>
      </div>
      <div
        className={cn(
          "w-[300px] rounded-md border border-gray-200 border-opacity-25  p-3  bg-opacity-80 bg-[#142428CC]",
          currentSubject ? "block" : "hidden",
        )}
      >
        <ActiveSubject currentSubject={currentSubject} />
      </div>
    </div>
  );
};

export default SubjectTool;
