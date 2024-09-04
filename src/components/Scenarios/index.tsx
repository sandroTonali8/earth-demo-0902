import { Button, Input, Pagination, Tooltip } from "@douyinfe/semi-ui";
import { useRequest } from "ahooks";
import { useAtom } from "jotai";
import { debounce } from "lodash";
import { useEffect, useRef, useState } from "react";

import { eventEmitter } from "@/event";
import { reporterAtom } from "@/globals/reporter";
import { userAtom } from "@/globals/user";
import useT from "@/hooks/use-t";
import { queryProject } from "@/services/project";
import { cn } from "@/utils/shadcn";

import styles from "./index.module.scss";

import Icons from "../Icons";
import NoData from "../NoData";
import SaveOrUpdateModal from "./SaveOrUpdateModal";
import ScenarioCard, { ScenarioCardPlaceHolder } from "./ScenarioCard";

interface UserProps {
  className?: string;
  hideHeader?: boolean;
  defaultQuery?: API.QueryProjectBody;
}

const Scenarios: React.FC<UserProps> = (props) => {
  const { className, hideHeader, defaultQuery } = props;
  const t = useT("scenarios");
  const [currentUser] = useAtom(userAtom);
  const [reporter, setReporter] = useAtom(reporterAtom);

  const [params, setParams] = useState({
    pageNum: 1,
    pageSize: 6,
  });
  const [queryBody, setQueryBody] = useState<API.QueryProjectBody>({
    keyword: "",
    allPublicFlag: false,
    allUserFlag: true,
    ...defaultQuery,
  });
  const [keyword, setKeyword] = useState("");

  const [isSceSaveOpen, setSceSaveOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const { data, error, loading, run } = useRequest(
    () => queryProject(params, { ...queryBody, keyword }),
    {
      refreshDeps: [params, queryBody],
    },
  );

  useEffect(() => {
    const searchDebounce = debounce(() => {
      run();
      reporter?.sendClkEvent("search", "EarthExplorer_user_search", {
        keyword,
      });
    }, 300);
    searchDebounce();
    return () => {
      searchDebounce.cancel();
    };
  }, [keyword]);

  useEffect(() => {
    eventEmitter.on("refresh_projectList", run);
    return () => {
      eventEmitter.off("refresh_projectList");
    };
  }, []);

  return (
    <div
      className={cn(
        "text-white p-2 flex flex-col h-full",
        className,
        styles.scenarios,
      )}
    >
      {!hideHeader && (
        <div className="flex w-full justify-between items-center">
          <span className="text-sm">{t("scenarios")}</span>
          {currentUser.name && (
            <Button
              theme="solid"
              type="primary"
              className="flex justify-center items-center rounded-[4px] shadow-sm"
              onClick={() => {
                setSceSaveOpen(true);
              }}
              icon={<Icons.ScenariosSaveBtn />}
            >
              <span className=" ml-[4px] text-[12px] font-[400]">
                {t("saveData")}
              </span>
            </Button>
          )}
        </div>
      )}
      <div>
        <div className="flex gap-2 items-center">
          <Input
            type="search"
            placeholder={t("search")}
            className="my-2 bg-[#142428BF] border border-gray-200 border-opacity-25"
            value={keyword}
            onChange={(val) => setKeyword(val)}
            showClear
          />
          {currentUser.name && (
            <Tooltip
              content={
                queryBody.allUserFlag ? t("switch2Private") : t("switch2Public")
              }
            >
              <Button
                type="primary"
                icon={<Icons.Private />}
                theme={queryBody.allUserFlag ? "light" : "solid"}
                onClick={() =>
                  setQueryBody((old) => ({
                    ...old,
                    allUserFlag: !old.allUserFlag,
                  }))
                }
              />
            </Tooltip>
          )}
        </div>
        <div className="text-xs flex px-1 justify-between items-center">
          <div className="flex gap-2 items-center">
            <span>
              {t(queryBody.allUserFlag ? "publicList" : "privateList")}
            </span>
          </div>
          <div>{t("data", { num: data?.total ?? 0 })}</div>
        </div>
      </div>

      <div ref={ref} className="flex-1 overflow-auto pr-2 mt-2">
        <div className="w-full flex flex-col gap-2">
          {loading ? (
            new Array(params.pageSize)
              .fill(0)
              .map((i, index) => <ScenarioCardPlaceHolder key={index} />)
          ) : !data || data.total === 0 ? (
            <NoData />
          ) : (
            data.rows.map((item, index) => {
              return <ScenarioCard data={item} key={item.id} />;
            })
          )}
        </div>
      </div>

      <Pagination
        currentPage={params.pageNum}
        pageSize={params.pageSize}
        size="small"
        className="mx-auto"
        total={data?.total}
        showSizeChanger={false}
        onChange={(pageNum, pageSize) => {
          setParams({ pageNum, pageSize });
          if (ref.current)
            ref.current.scrollTo({
              top: 0,
              behavior: "smooth",
            });
        }}
        hoverShowPageSelect
      />
      <SaveOrUpdateModal open={isSceSaveOpen} onOpenChange={setSceSaveOpen} />
    </div>
  );
};

export default Scenarios;
