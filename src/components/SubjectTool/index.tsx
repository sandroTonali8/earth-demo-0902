import { useState } from "react";

import { Input } from "@/components/ui/input";

import Icons from "../Icons";
import SubjectLi from "./SubjectLi";

const SubjectTool = () => {
  const [currentMode, setCurrentMode] = useState<"list" | "icon">("list");

  const arr = [
    {
      name: "Paleontology",
      number: 516,
    },
    {
      name: "fdfga",
      number: 516,
    },
    {
      name: "asawsw",
      number: 0,
    },
    {
      name: "aaaa",
      number: 0,
    },
    {
      name: "addd",
      number: 16,
    },
  ];

  return (
    <div className=" h-[750px] w-full p-3  bg-opacity-80 bg-[#142428CC]">
      <div className="flex justify-between">
        <Icons.logo />
        {currentMode === "list" ? <Icons.listMode /> : <Icons.iconMode />}
      </div>
      <Input
        type="search"
        placeholder="搜索学科"
        className="my-2 h-8 bg-[#142428BF] border border-gray-200 border-opacity-25 "
      />
      <div>
        {arr.map((item) => (
          <SubjectLi data={item} key={item.name} />
        ))}
      </div>
    </div>
  );
};

export default SubjectTool;
