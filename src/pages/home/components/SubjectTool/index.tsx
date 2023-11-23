import { IconLoading } from "@douyinfe/semi-icons";
import {
  IllustrationNoResult,
  IllustrationNoResultDark,
} from "@douyinfe/semi-illustrations";
import { Button, Spin, Tooltip } from "@douyinfe/semi-ui";
import { Empty } from "@douyinfe/semi-ui";
import { useRequest } from "ahooks";
import { useAtom } from "jotai";
import { debounce } from "lodash";
import { useEffect, useState } from "react";

import Icons from "@/components/Icons";
import { Input } from "@/components/ui/input";
import { subjectAtom } from "@/globals/subject";
import useT from "@/hooks/use-t";
import { getDataAtoms, getSubjectNumbers } from "@/services/search";
import { cn } from "@/utils/shadcn";

import style from "./index.module.scss";

import ActiveSubject from "./ActiveSubject";
import SubjectLi from "./SubjectLi";
import subjectList from "./chore";

export interface SubjectLiType {
  name: string;
  number: number;
  icon: (style: any) => React.ReactElement;
  id: number;
}

const SubjectTool = () => {
  const t = useT("map.SubjectTool");
  const [currentMode, setCurrentMode] = useState<"list" | "icon">("list");
  const [currentSubject, setCurrentSubject] = useState<SubjectLiType | null>(
    null,
  );
  // const [list, setList] = useState(subjectList);
  const [list, setList] = useState<any[]>([]);

  const [initList, setInitList] = useState<any[]>([]);
  const [isEmpty, setEmpty] = useState(false);
  let timer: NodeJS.Timeout | any = null;

  useEffect(() => {
    reserch();
  }, []);

  const reserch = () => {
    setEmpty(false);
    timer = setTimeout(() => {
      setEmpty(true);
    }, 20000);
    const idList = subjectList.map((item) => item.id);
    getSubjectNumbers({
      idList,
      type: "60001",
    }).then((res) => {
      const result = res.data.data;
      const newArr = subjectList
        .map((item) => ({
          ...item,
          number:
            result.find((temp) => temp.id === item.id)?.dataAtomCount ?? 0,
        }))
        .sort((a, b) => b.number - a.number);
      setInitList(newArr);
      setEmpty(false);
      clearTimeout(timer);
    });
  };

  useEffect(() => {
    setList(initList);
  }, [initList]);

  const modeChange = () => {
    setCurrentMode(currentMode === "list" ? "icon" : "list");
  };

  const [, setSubject] = useAtom(subjectAtom);
  const liClick = (item: SubjectLiType | null) => {
    setSubject({
      name: item?.name === currentSubject?.name ? null : item?.name ?? null,
    });
    setCurrentSubject(item?.id === currentSubject?.id ? null : item);
  };

  const searchSubject = debounce((e: any) => {
    setList(
      e.target.value
        ? initList.filter((item) => item.name.includes(e.target.value))
        : initList,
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
          currentMode === "list" ? "w-[13.75rem]" : "w-[9.5rem]",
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
            style.emptyBox,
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
          {isEmpty ? (
            <div className="flex flex-col items-center w-full">
              <Empty
                image={
                  <IllustrationNoResult style={{ width: 150, height: 150 }} />
                }
                darkModeImage={
                  <IllustrationNoResultDark
                    style={{ width: 150, height: 150 }}
                  />
                }
                description={"搜索无结果"}
                style={{ padding: 30, color: "#fff" }}
              />
              <Button
                theme="solid"
                type="tertiary"
                style={{ marginRight: 8 }}
                onClick={reserch}
              >
                刷新
              </Button>
            </div>
          ) : (
            <div className="flex justify-center w-full pt-[200px] opacity-[0.5]">
              <Spin size="large" indicator={<IconLoading />} />
            </div>
          )}
        </div>
        <div
          className={cn(
            "grid grid-cols-2 pl-1 pr-2 gap-3 mt-4 w-full h-[calc(100%-78px)] overflow-x-hidden	overflow-y-auto text-white",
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
                    item.name !== currentSubject?.name &&
                    "bg-white/[0.15] hover:bg-primary/80",
                  item.name === currentSubject?.name && "bg-primary",
                )}
                onClick={() => liClick(item.number ? item : null)}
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
