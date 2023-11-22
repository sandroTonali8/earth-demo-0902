import { Pagination, Popover, TabPane, Tabs } from "@douyinfe/semi-ui";
import { useRequest } from "ahooks";
import { debounce } from "lodash";
import { useEffect, useState } from "react";

import Icons from "@/components/Icons";
import { Input } from "@/components/ui/input";
import useT from "@/hooks/use-t";
import { getDataAtom, getDataSet } from "@/services/search";
import { cn } from "@/utils/shadcn";

import style from "./index.module.scss";

import AtomLi from "./AtomLi";
import GeoTime from "./GeoTime";

const ActiveSubject = ({
  currentSubject,
}: {
  currentSubject: string | null;
}) => {
  const t = useT("map.SubjectTool");

  const {
    data: atomData,
    loading: atomLoading,
    run: runAtom,
  } = useRequest((param) => getDataAtom(param), {
    manual: true,
  });
  const {
    data: dataSetData,
    loading: dataSetLoading,
    run: runDataSet,
  } = useRequest((param) => getDataSet(param), {
    manual: true,
  });
  const [isFirst, setIsFirst] = useState(true);
  const [geoTimeVisible, setGeoTimeVisible] = useState(false);
  const [params, setParams] = useState({
    keyword: "",
    page: 1,
    top: 0,
    base: 4000,
  });
  const [currentTab, setCurrentTab] = useState("dataSet");

  useEffect(() => {
    if (currentSubject) {
      const param = isFirst
        ? {
            keyword: params.keyword,
            subject: currentSubject,
            page: params.page,
            pageSize: 10,
          }
        : {
            keyword: params.keyword,
            subject: currentSubject,
            geologicAge: [params.top, params.base],
            page: params.page,
            pageSize: 10,
          };
      if (currentTab === "dataAtom") {
        runAtom(param);
      } else {
        runDataSet(param);
      }
      setIsFirst(false);
    }
  }, [currentSubject, currentTab, params]);

  useEffect(() => {
    setParams((old) => ({ ...old, page: 1 }));
  }, [currentSubject, currentTab]);

  const setTime = (val: { top: number; base: number }) => {
    setParams((old) => ({ ...old, top: val.top, base: val.base }));
  };

  const inputChange = debounce((e: any) => {
    setParams((old) => ({ ...old, keyword: e.target.value }));
  }, 400);

  if (!currentSubject) {
    return <></>;
  }

  return (
    <>
      <div className="text-sm text-white/[0.8]">{currentSubject}</div>
      <Input
        type="search"
        placeholder={t("searchData")}
        className="my-2 h-8 bg-[#142428BF] border border-gray-200 border-opacity-25"
        onChange={inputChange}
      />
      <div className="flex justify-between items-center">
        <div className="flex justify-center items-center">
          <Popover
            content={
              <div className="w-[1100px] p-3">
                <GeoTime
                  setParams={setTime}
                  params={params}
                  onSubmit={() => setGeoTimeVisible(false)}
                />
              </div>
            }
            visible={geoTimeVisible}
            trigger="click"
          >
            <div
              onClick={() => setGeoTimeVisible(true)}
              title={t("timeFilter")}
              className="flex px-2 py-1 cursor-pointer rounded-md border bg-[#142428BF] border-gray-200 border-opacity-25 items-center justify-between gap-1 text-white text-sm"
            >
              <Icons.BallIcon />
              <span>{(params?.base ?? 0) + " - " + (params?.top ?? 0)}</span>
            </div>
          </Popover>

          {/* <div className="ml-2 flex px-2 py-1 cursor-pointer rounded-md border bg-[#142428BF] border-gray-200 border-opacity-25 items-center justify-between gap-1 text-white text-sm">
            <Icons.DrawBtn />
            <span>{t("draw")}</span>
          </div> */}
        </div>
        <div className="text-white/[0.5] text-xs">
          {currentTab === "dataAtom" ? atomData?.total : dataSetData?.total}
          &nbsp;{t("numbers")}
        </div>
      </div>

      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="w-full h-full flex-1 overflow-hidden text-white/[0.8] text-sm flex gap-2">
          <Tabs
            type="line"
            size="small"
            className={style.tabs}
            activeKey={currentTab}
            onChange={(activeKey: string) => setCurrentTab(activeKey)}
          >
            <TabPane tab="DataSet" itemKey="dataSet">
              <div
                className={cn("h-full overflow-y-auto flex flex-col gap-2 p-2")}
              >
                {dataSetData?.list.map((item, index) => (
                  <AtomLi
                    type="dataSet"
                    data={item}
                    key={`${item.name}-${index}`}
                  />
                ))}
              </div>
            </TabPane>
            <TabPane tab="DataAtom" itemKey="dataAtom">
              <div
                className={cn("h-full overflow-y-auto flex flex-col gap-2 p-2")}
              >
                {atomData?.list.map((item, index) => (
                  <AtomLi
                    type="dataAtom"
                    data={item}
                    key={`${item.layerName}-${index}`}
                  />
                ))}
              </div>
            </TabPane>
          </Tabs>
        </div>
        <div className={style.pagination}>
          <Pagination
            currentPage={params.page}
            total={
              currentTab === "dataSet" ? dataSetData?.total : atomData?.total
            }
            pageSize={10}
            onPageChange={(page: number) => {
              setParams((old) => ({ ...old, page }));
            }}
            size="small"
          ></Pagination>
        </div>
      </div>
    </>
  );
};

export default ActiveSubject;
