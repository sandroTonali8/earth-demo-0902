import { Tooltip } from "@douyinfe/semi-ui";
import { useAtom } from "jotai";
import { useEffect, useMemo, useState } from "react";

import { subjectAtom } from "@/globals/subject";
import useT from "@/hooks/use-t";
import { getSubjectNumbers } from "@/services/search";
import { cn } from "@/utils/shadcn";

import style from "./index.module.scss";

import Scenarios from "../Scenarios";
import User from "../User";
import ActiveCase from "./ActiveCase";
import ActiveSubject from "./ActiveSubject";
import Empty from "./Empty";
import SubjectLi from "./SubjectLi";
import { mockCaseList, subjectList } from "./chore";

import type { PropsWithChildren } from "react";

export interface SubjectLiType {
  name: string;
  number: number;
  icon: (style: any) => React.ReactElement;
  showTabType: "dataSet" | "dataAtom";
  id: number;
}

type CardType = "discipline" | "cases" | "";

export interface SubjectTolProps {
  tabKey: "discipline" | "cases" | "account" | "scenarios" | "";
}

const SubjectTool = ({ tabKey }: PropsWithChildren<SubjectTolProps>) => {
  const t = useT("map.SubjectTool");
  const [currentMode, setCurrentMode] = useState<"list" | "icon">("list");
  const [currentSubject, setCurrentSubject] = useState<SubjectLiType | null>(
    null,
  );
  const [showPanel, setShowPanel] = useState<CardType>("");
  const [list, setList] = useState<SubjectLiType[]>(
    subjectList as SubjectLiType[],
  );

  const [initList, setInitList] = useState<any[]>([]);
  const [isEmpty, setEmpty] = useState(false);

  useEffect(() => {
    reserch();
  }, []);
  useEffect(() => {
    setCurrentSubject(null);
  }, [tabKey]);

  const panelWidth = useMemo(() => {
    if (tabKey === "account" || tabKey === "scenarios") return "w-[20rem]";
    return tabKey ? "w-[32.375rem]" : "w-0";
  }, [tabKey]);

  const leftWidth = useMemo(() => {
    return tabKey === "account" || tabKey === "scenarios"
      ? "w-[20rem]"
      : "w-[12.5rem]";
  }, [tabKey]);

  useEffect(() => {
    if (tabKey === "discipline" || tabKey === "cases" || tabKey === "")
      setShowPanel(tabKey);
  }, [tabKey]);

  const reserch = () => {
    setEmpty(false);
    const idList = subjectList.map((item) => item.id);
    getSubjectNumbers({
      idList,
      type: "60001",
    })
      .then((res) => {
        const result = res.data.data;
        const newArr = subjectList
          .map((item) => ({
            ...item,
            number:
              result.find((temp) => temp.id === item.id)?.dataAtomCount ?? 0,
            showTabType: result.find((temp) => temp.id === item.id)
              ?.dataSetCount
              ? "dataSet"
              : "dataAtom",
            name: result.find((temp) => temp.id === item.id)?.name ?? "",
          }))
          .sort((a, b) => b.number - a.number);
        setInitList(newArr);
        setEmpty(false);
      })
      .catch((err) => {
        setEmpty(true);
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
      name: item?.name === currentSubject?.name ? null : (item?.name ?? null),
    });
    setCurrentSubject(item?.id === currentSubject?.id ? null : item);
    if (tabKey === "discipline" || tabKey === "cases") setShowPanel(tabKey);
    else setShowPanel("");
  };
  return (
    <div
      className={cn(
        "h-full flex overflow-hidden transition-all duration-200 ease-in-out relative",
        panelWidth,
      )}
    >
      <div
        className={cn(
          "h-full z-20 bg-[#23343D] pt-3.5 border-r border-[#384A54]",
          leftWidth,
        )}
      >
        {tabKey === "discipline" ? (
          <div className="h-full overflow-y-auto flex flex-col">
            <div
              className={cn(
                "h-full flex flex-col	overflow-y-auto overflow-x-hidden",
                currentMode === "list" ? "flex" : "hidden",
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
              {!initList.length && (
                <Empty
                  isEmpty={isEmpty}
                  onReserch={() => {
                    reserch();
                  }}
                ></Empty>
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
        ) : (
          ""
        )}
        {tabKey === "cases" ? (
          <div className={cn("w-full flex-1 overflow-y-auto")}>
            {mockCaseList.map((item) => {
              return (
                <SubjectLi
                  data={item}
                  noIcon={false}
                  currentSubject={currentSubject}
                  liClick={liClick}
                  key={item.name}
                />
              );
            })}
          </div>
        ) : (
          ""
        )}
        {tabKey === "account" && <User />}
        {tabKey === "scenarios" && <Scenarios />}
      </div>

      <div
        className={cn(
          "w-80 overflow-hidden  h-full flex flex-col border-r border-[#384A54] p-3 bg-[#1C2B34] transition-width duration-200 ease-in-out z-10 absolute right-0 top-0",
          "translate-x-[0%]",
        )}
      >
        {showPanel === "discipline" ? (
          <ActiveSubject
            showPanel={showPanel}
            currentSubject={currentSubject}
          />
        ) : showPanel === "cases" ? (
          <ActiveCase showPanel={showPanel} currentSubject={currentSubject} />
        ) : (
          <></>
        )}
      </div>
    </div>
  );
};

export default SubjectTool;
