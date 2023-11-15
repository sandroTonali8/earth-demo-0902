import { Tooltip } from "@douyinfe/semi-ui";
import { useRequest } from "ahooks";
import { useAtom } from "jotai";
import { debounce } from "lodash";
import { useEffect, useState } from "react";

import Icons from "@/components/Icons";
import { Input } from "@/components/ui/input";
import { subjectAtom } from "@/globals/subject";
import useT from "@/hooks/use-t";
import { getSubjectNumbers } from "@/services/search";
import { cn } from "@/utils/shadcn";

import ActiveSubject from "./ActiveSubject";
import SubjectLi from "./SubjectLi";
import subjectList from "./chore";

const SubjectTool = () => {
  const t = useT("map.SubjectTool");
  const [currentMode, setCurrentMode] = useState<"list" | "icon">("list");
  const [currentSubject, setCurrentSubject] = useState<string | null>(null);
  const [list, setList] = useState(subjectList);
  // const [list, setList] = useState([]);

  // useEffect(() => {
  //   const idList = subjectList.map((item) => item.id);
  //   getSubjectNumbers({
  //     idList,
  //     type: "60001",
  //   }).then((res) => {
  //     const result = res.data.data;
  //     const newArr = subjectList.map((item) => ({
  //       ...item,
  //       number: result.find((temp) => temp.id === item.id).resCount,
  //     }));
  //     setList(newArr);
  //   });
  // }, []);

  const modeChange = () => {
    setCurrentMode(currentMode === "list" ? "icon" : "list");
  };

  const [, setSubject] = useAtom(subjectAtom);
  const liClick = (name: string | null) => {
    setSubject({ name: name === currentSubject ? null : name });
    setCurrentSubject(name === currentSubject ? null : name);
  };

  const searchSubject = debounce((e: any) => {
    setList(
      e.target.value
        ? subjectList.filter((item) => item.name.includes(e.target.value))
        : subjectList,
    );
  }, 300);

  return (
    <div
      className={cn(
        "h-full pl-4 pt-4 flex overflow-hidden transition-all duration-300 ease-in-out",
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
          placeholder={t("searchSubject")}
          className="my-2 h-8 bg-[#142428BF] border border-gray-200 border-opacity-25"
          onChange={searchSubject}
        />
        <div
          className={cn(
            "mt-4 w-full h-[calc(100%-78px)] pr-2	overflow-y-auto",
            currentMode === "list" ? "block" : "hidden",
          )}
        >
          {list.map((item) => (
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
            "grid grid-cols-2 gap-4 mt-4 w-full h-[calc(100%-78px)] overflow-x-hidden	overflow-y-auto text-white",
            currentMode === "icon" ? "grid" : "hidden",
          )}
        >
          {list.map((item) => (
            <Tooltip
              content={<article>{item.name}</article>}
              arrowPointAtCenter={false}
              position={"top"}
              key={item.name}
            >
              <div
                className={cn(
                  "w-[50px] h-[50px] transition-all flex items-center justify-center rounded-md  cursor-pointer",
                  item.number === 0 && "cursor-not-allowed bg-white/[0.08]",
                  item.number !== 0 &&
                    item.name !== currentSubject &&
                    "bg-white/[0.15] hover:bg-primary/80",
                  item.name === currentSubject && "bg-primary",
                )}
                onClick={() => liClick(item.number ? item.name : null)}
              >
                {item.icon({
                  style: { opacity: `${item.number === 0 ? 0.4 : 1}` },
                })}
              </div>
            </Tooltip>
          ))}
        </div>
      </div>
      <div
        className={cn(
          "w-[318px] overflow-hidden h-full flex flex-col rounded-md border border-gray-200 border-opacity-25 p-3 bg-[#142428E5]/90",
          currentSubject ? "flex" : "hidden",
        )}
      >
        <ActiveSubject currentSubject={currentSubject} />
      </div>
    </div>
  );
};

export default SubjectTool;
