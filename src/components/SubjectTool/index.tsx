import { useState } from "react";

import { Input } from "@/components/ui/input";
import { cn } from "@/utils/shadcn";

import Icons from "../UserIcons";
import SubjectLi from "./SubjectLi";
import subjectList from "./chore";

const SubjectTool = () => {
  const [currentMode, setCurrentMode] = useState<"list" | "icon">("list");

  const modeChange = () => {
    setCurrentMode(currentMode === "list" ? "icon" : "list");
  };

  const liClick = (name: string) => {
    console.log("name", name);
  };

  return (
    <div className="h-[750px]">
      <div
        className={cn(
          " w-full h-full p-3  bg-opacity-80 bg-[#142428CC]",
          currentMode === "list" ? "w-[220px]" : "w-[144px]",
        )}
      >
        <div className="flex justify-between">
          <Icons.logo />
          <div className="cursor-pointer" onClick={modeChange}>
            {currentMode === "list" ? <Icons.listMode /> : <Icons.iconMode />}
          </div>
        </div>
        <Input
          type="search"
          placeholder="搜索学科"
          className="my-2 h-8 bg-component-background border border-gray-200 border-opacity-25"
        />
        <div
          className={cn(
            "mt-4 w-full	overflow-hidden	 h-[630px]",
            currentMode === "list" ? "block" : "hidden",
          )}
        >
          {subjectList.map((item) => (
            <SubjectLi data={item} key={item.name} />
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
              className={cn(
                "w-[50px] h-[50px] flex items-center justify-center  rounded-md  cursor-pointer",
                item.number === 0 ? "bg-white/[0.08]" : "bg-white/[0.15]",
              )}
              onClick={() => liClick(item.name)}
            >
              {item.icon({
                style: { opacity: `${item.number === 0 ? 0.4 : 1}` },
              })}
            </div>
          ))}
        </div>
      </div>
      {/* <div className="w-[300px]">

      </div> */}
    </div>
  );
};

export default SubjectTool;
