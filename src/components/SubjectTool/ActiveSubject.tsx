import {
  Modal,
  Pagination,
  Popover,
  Skeleton,
  Spin,
  TabPane,
  Tabs,
} from "@douyinfe/semi-ui";
import { useRequest } from "ahooks";
import { useAtom } from "jotai";
import { debounce, set } from "lodash";
import { useEffect, useRef, useState } from "react";

import Icons from "@/components/Icons";
import RectDrawer from "@/components/RectDrawer/RectDrawer";
import TemplateSkeleton from "@/components/TemplateSkeleton";
import { Input } from "@/components/ui/input";
import { reporterAtom } from "@/globals/reporter";
import useT from "@/hooks/use-t";
import { paleoMap } from "@/services/mock/africa";
import { getDataAtoms, getDataSets } from "@/services/search";
import { getAtomDetail, getDataSetDetail } from "@/services/search";
import { cn } from "@/utils/shadcn";

import style from "./index.module.scss";

import NoData from "../NoData";
import AtomLi from "./AtomLi";
import GeoTime from "./GeoTime";
// import CloseBtn from "@/components/CloseBtn";
import SubjectDetail from "./SubjectDetail";

import type { SubjectLiType } from ".";

type SearchParamsType = {
  spatialWkt: string | null;
  page: number;
  top: number;
  base: number;
};

const ActiveSubject = ({
  currentSubject,
  showPanel,
}: {
  currentSubject: SubjectLiType | null;
  showPanel: "discipline" | "cases";
}) => {
  const t = useT("map.SubjectTool");
  const {
    data,
    loading: atomLoading,
    run: runAtom,
  } = useRequest((param, paramData) => getDataAtoms(param, paramData), {
    manual: true,
    onSuccess: (result, params) => {
      //console.log(result, params);
      /* if (params[1]?.subjectId === 78) {
        result.data.total++;
        result.data.rows.push(paleoMap);
      } */
      /* 临时处理学科筛选逻辑 */
      if (params[1]?.subjectId === "") {
        const ActiveSubjectList = [142, 94, 2, 35, 78, 65];
        result.data.rows = result.data.rows.filter((row: any) => {
          // 初始化标志变量
          let containsAtLeastOne = false;
          const subjectLi = JSON.parse(row.subjects as string) as Array<
            Array<number>
          >;
          //console.log(subjectLi[0]);
          // 遍历数组
          if (!subjectLi[0]) return false;
          containsAtLeastOne = subjectLi[0].some((item) =>
            ActiveSubjectList.includes(item),
          );
          return containsAtLeastOne;
        });
        result.data.total = result.data.rows.length;
      }
      result.data.rows.forEach((row: any) => {
        row.cover = null;
      });
      setAtomData(result.data);
    },
    loadingDelay: 300,
  });
  const {
    data: setData,
    loading: dataSetLoading,
    run: runDataSet,
  } = useRequest((param, paramData) => getDataSets(param, paramData), {
    manual: true,
    onSuccess: (result, params) => {
      // console.log('set', result, params);
      /* 临时处理学科筛选逻辑 */
      if (params[1]?.subjectId === "") {
        const ActiveSubjectList = [142, 94, 2, 35, 78, 65];
        result.data.rows = result.data.rows.filter((row: any) => {
          // 初始化标志变量
          let containsAtLeastOne = false;
          const subjectLi = JSON.parse(row.subjects as string) as Array<
            Array<number>
          >;
          //console.log(subjectLi[0]);
          // 遍历数组
          if (!subjectLi[0]) return false;
          containsAtLeastOne = subjectLi[0].some((item) =>
            ActiveSubjectList.includes(item),
          );
          return containsAtLeastOne;
        });
        result.data.total = result.data.rows.length;
      }
      result.data.rows.forEach((row: any) => {
        row.cover = null;
      });
      setDataSetData(result.data);
    },
    loadingDelay: 300,
  });

  const [atomData, setAtomData] = useState({ rows: [], total: 0 });
  const [dataSetData, setDataSetData] = useState({ rows: [], total: 0 });
  const [geoTimeVisible, setGeoTimeVisible] = useState(false);
  const [keyword, setKeyword] = useState("");
  const atomRef = useRef<HTMLDivElement>(null);
  const setRef = useRef<HTMLDivElement>(null);
  const [params, setParams] = useState<SearchParamsType>({
    spatialWkt: "",
    page: 1,
    top: 0,
    base: 0,
  });
  const [dataDetail, setDataDetail] = useState<any>();
  const [isShowDetail, setShowDetail] = useState(false);
  const [currentTab, setCurrentTab] = useState("dataAtom");
  const [reporter, setReporter] = useAtom(reporterAtom);

  const requestData = () => {
    const top = !params.top && !params.base ? "" : params.top;
    const base = !params.top && !params.base ? "" : params.base;
    const paramData = {
      keywords: keyword,
      subjectId: currentSubject ? currentSubject.id : "",
      spatial: params.spatialWkt,
      top,
      base,
    };
    const param = {
      pageSize: currentSubject ? 10 : 500,
      pageNum: params.page,
    };
    if (currentTab === "dataAtom") {
      runAtom(param, paramData);
    } else {
      runDataSet(param, paramData);
    }
  };

  useEffect(() => {
    if (showPanel === "discipline") {
      requestData();
    }
  }, [params]);

  useEffect(() => {
    const searchDebounce = debounce(() => {
      requestData();
      reporter?.sendClkEvent("search", "EarthExplorer_secondaryTree_search", {
        keyword,
      });
    }, 300);
    if (showPanel === "discipline") {
      searchDebounce();
    }
    return () => {
      searchDebounce.cancel();
    };
  }, [keyword]);

  useEffect(() => {
    if (currentTab === "dataAtom") {
      setDataSetData({ rows: [], total: 0 });
    } else {
      setAtomData({ rows: [], total: 0 });
    }
    if (showPanel === "discipline") {
      if (params.page !== 1) {
        setParams((old) => ({ ...old, page: 1 }));
      } else {
        requestData();
      }
    }
  }, [currentTab]);

  useEffect(() => {
    //console.log(currentSubject, params);
    if (currentSubject === null) {
      requestData();
    } else if (currentSubject?.showTabType !== currentTab) {
      setCurrentTab(currentSubject?.showTabType ?? "dataAtom");
    } else if (params.page !== 1) {
      setParams((old) => ({ ...old, page: 1 }));
    } else {
      requestData();
    }
  }, [currentSubject]);

  const setTime = (val: { top: number; base: number }) => {
    reporter?.sendClkEvent(
      "clk",
      "EarthExplorer_secondaryTree_timeScaleChange",
      {
        top: val.top,
        base: val.base,
      },
    );
    setParams((old) => ({ ...old, top: val.top, base: val.base }));
  };

  const inputChange = (e: any) => {
    setKeyword(e.target.value);
    if (params.page !== 1) {
      setParams((old) => ({ ...old, page: 1 }));
    }
  };

  /*   if (!currentSubject) {
    return <></>;
  } */
  const toShowDetail = async (id: any, type: any) => {
    setShowDetail(true);
    if (type === "dataSet") {
      const setDetail = await getDataSetDetail(id).catch((cat) => {});
      setDataDetail(setDetail?.data?.data);
    } else {
      const atomDetail = await getAtomDetail(id).catch((cat) => {});
      setDataDetail(atomDetail?.data?.data);
    }
  };

  return (
    <>
      <div className="text-sm text-white">
        {currentSubject ? currentSubject.name : "All Data"}
      </div>
      <Input
        type="search"
        placeholder={t("searchData")}
        className="my-2 h-8 bg-[#142428BF] border border-gray-200 border-opacity-25"
        value={keyword}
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
              <span>{(params?.base ?? 0) + " - " + (params?.top ?? 0)} Ma</span>
            </div>
          </Popover>
          <RectDrawer
            boundary={params.spatialWkt}
            onChange={(bound) => {
              reporter?.sendClkEvent(
                "clk",
                "EarthExplorer_secondaryTree_bound",
                {
                  spatialWkt: bound,
                },
              );
              setParams((old) => ({
                ...old,
                spatialWkt: bound,
              }));
            }}
          />
        </div>
        <div className="text-white/[0.5] text-xs">
          {currentTab === "dataAtom" ? atomData?.total : dataSetData?.total}
          &nbsp;{t("numbers")}
        </div>
      </div>

      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="w-full h-full flex-1 overflow-hidden text-white/[0.8] text-sm flex gap-2">
          <Tabs
            type="button"
            className={style.tabs}
            activeKey={currentTab}
            onChange={(activeKey: string) => {
              setCurrentTab(activeKey);
              reporter?.sendClkEvent("clk", "EarthExplorer_secondaryTree_tab", {
                activeKey,
              });
            }}
          >
            <TabPane tab="DataSet" itemKey="dataSet">
              <div
                className={cn("h-full overflow-y-auto flex flex-col gap-2 p-2")}
                ref={setRef}
              >
                <Skeleton
                  placeholder={<TemplateSkeleton />}
                  loading={dataSetLoading}
                >
                  {(dataSetData?.rows?.length ?? 0) > 0 ? (
                    dataSetData?.rows?.map((item: any, index: number) => (
                      <AtomLi
                        showDetail={toShowDetail}
                        type="dataSet"
                        data={item}
                        key={`${item.title}-${index}`}
                      />
                    ))
                  ) : (
                    <NoData />
                  )}
                </Skeleton>
              </div>
            </TabPane>
            <TabPane tab="DataAtom" itemKey="dataAtom">
              <div
                className={cn("h-full overflow-y-auto flex flex-col gap-2 p-2")}
                ref={atomRef}
              >
                <Skeleton
                  placeholder={<TemplateSkeleton />}
                  loading={atomLoading}
                >
                  {(atomData?.rows?.length ?? 0) > 0 ? (
                    <>
                      {atomData?.rows?.map((item: any, index: number) => (
                        <AtomLi
                          type="dataAtom"
                          data={item}
                          showDetail={toShowDetail}
                          key={`${item.title}-${index}`}
                        />
                      ))}
                    </>
                  ) : (
                    <NoData />
                  )}
                </Skeleton>
              </div>
            </TabPane>
          </Tabs>
        </div>
        <div className={style.pagination}>
          <Pagination
            currentPage={params.page}
            total={
              currentTab === "dataSet" ? dataSetData.total : atomData.total
            }
            pageSize={currentSubject ? 10 : 500}
            onPageChange={(page: number) => {
              setParams((old) => ({ ...old, page }));
              if (currentTab === "dataAtom" && atomRef.current) {
                atomRef.current.scrollTo({
                  top: 0,
                  behavior: "smooth",
                });
              } else if (setRef.current) {
                setRef.current.scrollTo({
                  top: 0,
                  behavior: "smooth",
                });
              }
            }}
            size="small"
            hoverShowPageSelect
          ></Pagination>
        </div>
      </div>

      <Modal
        visible={isShowDetail}
        closeOnEsc={true}
        centered={true}
        onCancel={() => {
          setShowDetail(false);
          setDataDetail(null);
        }}
        hasCancel={false}
        mask={true}
        width={"50rem"}
        className={style.detailModel}
      >
        <SubjectDetail data={dataDetail} type={currentTab} />
      </Modal>
    </>
  );
};

export default ActiveSubject;
