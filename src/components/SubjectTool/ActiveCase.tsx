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
import { debounce } from "lodash";
import { useEffect, useState } from "react";

import Icons from "@/components/Icons";
import RectDrawer from "@/components/RectDrawer/RectDrawer";
import TemplateSkeleton from "@/components/TemplateSkeleton";
import { Input } from "@/components/ui/input";
import useT from "@/hooks/use-t";
import {
  getCasSetData,
  getCaseData,
  getCaseDatasetDetail,
  getCaseDetail,
  getDataAtoms,
  getDataSets,
} from "@/services/search";
import { cn } from "@/utils/shadcn";

import style from "./index.module.scss";

import NoData from "../NoData";
import AtomLi from "./AtomLi";
import GeoTime from "./GeoTime";

import type { SubjectLiType } from ".";

type SearchParamsType = {
  keyword: string;
  spatialWkt: string | null;
  page: number;
  top: number;
  base: number;
};

const ActiveCase = ({
  currentSubject,
  showPanel,
}: {
  currentSubject: SubjectLiType | null;
  showPanel: "discipline" | "cases";
}) => {
  const t = useT("map.SubjectTool");
  const {
    data: caseData,
    loading: caseLoading,
    run: runCase,
  } = useRequest((param, paramData) => getCaseData(param, paramData), {
    manual: true,
    loadingDelay: 300,
  });

  const {
    data: caseDatasetData,
    loading: caseDatasetLoading,
    run: runDataset,
  } = useRequest((param, paramData) => getCasSetData(param, paramData), {
    manual: true,
    loadingDelay: 300,
  });

  const [geoTimeVisible, setGeoTimeVisible] = useState(false);
  const [isShowDetail, setShowDetail] = useState(false);
  const [params, setParams] = useState<SearchParamsType>({
    keyword: "",
    spatialWkt: "",
    page: 1,
    top: 0,
    base: 0,
  });

  const [currentModelDetail, setCurrentModelDetail] = useState<any>({});
  const [currentTab, setCurrentTab] = useState("dataAtom");
  useEffect(() => {
    const searchDedounce = debounce(() => {
      const top = !params.top && !params.base ? "" : params.top;
      const base = !params.top && !params.base ? "" : params.base;
      const paramData = {
        keywords: params.keyword,
        subjectId: currentSubject?.id,
        spatial: params.spatialWkt,
        top,
        base,
      };
      const param = {
        pageSize: 10,
        pageNum: params.page,
      };
      if (currentTab === "dataAtom") {
        runCase(param, paramData);
      }
      if (currentTab === "dataSet") {
        runDataset(param, paramData);
      }
    }, 300);

    if (currentSubject && showPanel === "cases") {
      searchDedounce();
    }

    return () => {
      searchDedounce.cancel();
    };
  }, [currentSubject, showPanel, currentTab, params]);

  useEffect(() => {
    if (params.page !== 1) {
      setParams((old) => ({ ...old, page: 1 }));
    }
  }, [currentSubject, currentTab]);

  useEffect(() => {
    if (currentSubject) {
      setCurrentTab(currentSubject?.showTabType ? "dataSet" : "dataAtom");
    }
  }, [currentSubject]);

  const setTime = (val: { top: number; base: number }) => {
    setParams((old) => ({ ...old, top: val.top, base: val.base }));
  };

  const inputChange = (e: any) => {
    setParams((old) => ({ ...old, keyword: e.target.value }));
  };

  if (!currentSubject) {
    return <></>;
  }
  const toShowDetail = async (id: any, type: any) => {
    if (type === "dataSet") {
      const setDetail = await getCaseDatasetDetail(id);
      setCurrentModelDetail(setDetail);
      setShowDetail(true);
    } else {
      const atomDetail = await getCaseDetail(id);
      setCurrentModelDetail(atomDetail);
      setShowDetail(true);
    }
  };

  return (
    <>
      <div className="text-sm text-white">{currentSubject.name}</div>
      <Input
        type="search"
        placeholder={t("searchData")}
        className="my-2 h-8 bg-[#142428BF] border border-gray-200 border-opacity-25"
        onChange={inputChange}
        value={params.keyword}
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
              setParams((old) => ({
                ...old,
                spatialWkt: bound,
              }));
            }}
          />
        </div>
        <div className="text-white/[0.5] text-xs">
          {currentTab === "dataAtom"
            ? caseData?.data?.total
            : caseDatasetData?.data?.total}
          &nbsp;{t("numbers")}
        </div>
      </div>

      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="w-full h-full flex-1 overflow-hidden text-white/[0.8] text-sm flex gap-2">
          <Tabs
            type="button"
            className={style.tabs}
            activeKey={currentTab}
            onChange={(activeKey: string) => setCurrentTab(activeKey)}
          >
            <TabPane tab="DataSet" itemKey="dataSet">
              <div
                className={cn("h-full overflow-y-auto flex flex-col gap-2 p-2")}
              >
                <div
                  className={cn(
                    "h-full overflow-y-auto flex flex-col gap-2 p-2",
                  )}
                >
                  <Skeleton
                    placeholder={<TemplateSkeleton />}
                    loading={caseDatasetLoading}
                  >
                    {(caseDatasetData?.data?.rows.length ?? 0) > 0 ? (
                      caseDatasetData?.data?.rows.map(
                        (item: any, index: number) => (
                          <AtomLi
                            type="dataSet"
                            showPanel={showPanel}
                            data={item}
                            showDetail={toShowDetail}
                            key={`${item.title}-${index}`}
                          />
                        ),
                      )
                    ) : (
                      <NoData />
                    )}
                  </Skeleton>
                </div>
              </div>
            </TabPane>
            <TabPane tab="DataAtom" itemKey="dataAtom">
              <div
                className={cn("h-full overflow-y-auto flex flex-col gap-2 p-2")}
              >
                <Skeleton
                  placeholder={<TemplateSkeleton />}
                  loading={caseLoading}
                >
                  {caseData?.data?.rows.length ?? 0 ? (
                    caseData?.data?.rows.map((item: any, index: number) => (
                      <AtomLi
                        type="dataAtom"
                        showPanel={showPanel}
                        data={item}
                        showDetail={toShowDetail}
                        key={`${item.title}-${index}`}
                      />
                    ))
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
              currentTab === "dataSet"
                ? caseDatasetData?.data.total
                : caseData?.data?.total
            }
            pageSize={10}
            onPageChange={(page: number) => {
              setParams((old) => ({ ...old, page }));
            }}
            size="small"
            hoverShowPageSelect
          ></Pagination>
        </div>
      </div>
      <Modal
        footer={null}
        onCancel={() => setShowDetail(false)}
        hasCancel={false}
        visible={isShowDetail}
        className={style.caseDetailModel}
      >
        <h1>{currentModelDetail?.layerName ?? currentModelDetail?.title}</h1>
        <div className="flex items-center text-base font-medium">
          <div className="inline-block w-1 h-4 bg-[rgba(252,76,2,0.8)]" />
          &nbsp;&nbsp;Description
        </div>
        <p className="">{currentModelDetail?.desc}</p>
      </Modal>
    </>
  );
};

export default ActiveCase;
