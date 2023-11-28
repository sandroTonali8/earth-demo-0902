import { TabPane, Tabs, Tooltip } from "@douyinfe/semi-ui";
import { useRequest } from "ahooks";
import { useAtom } from "jotai";
import { debounce } from "lodash";
import { useEffect, useMemo, useState } from "react";

import Icons from "@/components/Icons";
import { Input } from "@/components/ui/input";
import { subjectAtom } from "@/globals/subject";
import useT from "@/hooks/use-t";
import { getDataAtoms, getSubjectNumbers } from "@/services/search";
import { cn } from "@/utils/shadcn";

import style from "./index.module.scss";

import ActiveCase from "./ActiveCase";
import ActiveSubject from "./ActiveSubject";
import Empty from "./Empty";
import SubjectLi from "./SubjectLi";
import { mockCaseList, subjectList } from "./chore";

export interface SubjectLiType {
  name: string;
  number: number;
  icon: (style: any) => React.ReactElement;
  id: number;
}

type CardType = "discipline" | "cases";

const SubjectTool = () => {
  const t = useT("map.SubjectTool");
  const [currentMode, setCurrentMode] = useState<"list" | "icon">("list");
  const [currentSubject, setCurrentSubject] = useState<SubjectLiType | null>(
    null,
  );
  const [cardTab, setcardTab] = useState<CardType>("discipline");
  const [showPanel, setShowPanel] = useState<CardType>("discipline");
  const [list, setList] = useState<SubjectLiType[]>(
    subjectList as SubjectLiType[],
  );
  const [caseList, setCaseList] = useState(mockCaseList);
  // const [list, setList] = useState<any[]>([]);

  const [initList, setInitList] = useState<any[]>([]);
  const [isEmpty, setEmpty] = useState(false);

  useEffect(() => {
    reserch();
  }, []);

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
      name: item?.name === currentSubject?.name ? null : item?.name ?? null,
    });
    setCurrentSubject(item?.id === currentSubject?.id ? null : item);
    setShowPanel(cardTab);
  };

  const searchSubject = debounce((e: any) => {
    if (cardTab === "discipline") {
      setList(
        e.target.value
          ? initList.filter((item) => item.name.includes(e.target.value))
          : initList,
      );
    } else {
      setCaseList(
        e.target.value
          ? mockCaseList.filter((item) => item.name.includes(e.target.value))
          : mockCaseList,
      );
    }
  }, 300);

  return (
    <div
      className={cn(
        "h-full pl-4 pt-4 flex  overflow-hidden transition-all duration-300 ease-in-out",
      )}
    >
      <div
        className={cn(
          "rounded-md border border-gray-200 border-opacity-25 h-full  p-3  bg-opacity-80 bg-[#142428CC]",
          currentMode === "list" ? "w-[13.75rem]" : "w-[9.5rem]",
        )}
      >
        <div className="flex justify-between">
          <Icons.Logo />
          {/* <div className="cursor-pointer" onClick={modeChange}>
            {currentMode === "list" ? (
              <Icons.ListModeIcon />
            ) : (
              <Icons.IconMode />
            )}
          </div> */}
        </div>
        <Tabs
          type="card"
          className={style.cardTabs}
          activeKey={cardTab}
          onChange={(activeKey: string) => setcardTab(activeKey as CardType)}
        >
          <TabPane tab="Discipline" itemKey="discipline">
            <div className="h-full overflow-y-auto flex flex-col">
              <Input
                type="search"
                placeholder={t("searchSubject")}
                className="my-2 h-8 bg-[#142428BF] border border-gray-200 border-opacity-25"
                onChange={searchSubject}
              />
              <div
                className={cn(
                  "h-full flex flex-col	overflow-y-auto pr-2 overflow-x-hidden",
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
                        item.number === 0 &&
                          "cursor-not-allowed bg-white/[0.08]",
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
          </TabPane>
          <TabPane tab="Cases" itemKey="cases">
            <Input
              type="search"
              onChange={searchSubject}
              placeholder={"Search Cases"}
              className="my-2 h-8 bg-[#142428BF] border border-gray-200 border-opacity-25"
            />
            <div className={cn("w-full flex-1 overflow-y-auto")}>
              {caseList.map((item) => {
                return (
                  <SubjectLi
                    data={item}
                    currentSubject={currentSubject}
                    liClick={liClick}
                    key={item.name}
                  />
                );
              })}
            </div>
          </TabPane>
        </Tabs>
      </div>

      <div
        className={cn(
          "w-[318px] overflow-hidden h-full flex flex-col rounded-md border border-gray-200 border-opacity-25 p-3 bg-[#142428E5]/90",
          currentSubject ? "flex" : "hidden",
        )}
      >
        {showPanel === "discipline" ? (
          <ActiveSubject
            showPanel={showPanel}
            currentSubject={currentSubject}
          />
        ) : (
          <ActiveCase showPanel={showPanel} currentSubject={currentSubject} />
        )}
      </div>
    </div>
  );
};

export default SubjectTool;
