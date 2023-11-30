import {
  Modal,
  Pagination,
  Popover,
  Spin,
  TabPane,
  Tabs,
} from "@douyinfe/semi-ui";
import { useRequest } from "ahooks";
import { debounce } from "lodash";
import { nanoid } from "nanoid";
import { useEffect, useState } from "react";

import Icons from "@/components/Icons";
import RectDrawer from "@/components/RectDrawer/RectDrawer";
import TemplateSkeleton from "@/components/TemplateSkeleton";
import { Input } from "@/components/ui/input";
import useT from "@/hooks/use-t";
import { getDataAtoms, getDataSets } from "@/services/search";
import { getAtomDetail, getDataSetDetail } from "@/services/search";
import { cn } from "@/utils/shadcn";

import style from "./index.module.scss";

import AtomLi from "./AtomLi";
import GeoTime from "./GeoTime";
// import CloseBtn from "@/components/CloseBtn";
import SubjectDetail from "./SubjectDetail";

import type { SubjectLiType } from ".";

type SearchParamsType = {
  keyword: string;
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
    data: atomData,
    loading: atomLoading,
    run: runAtom,
  } = useRequest((param, paramData) => getDataAtoms(param, paramData), {
    manual: true,
    loadingDelay: 300,
  });
  const {
    data: dataSetData,
    loading: dataSetLoading,
    run: runDataSet,
  } = useRequest((param, paramData) => getDataSets(param, paramData), {
    manual: true,
    loadingDelay: 300,
  });
  const [geoTimeVisible, setGeoTimeVisible] = useState(false);
  const [params, setParams] = useState<SearchParamsType>({
    keyword: "",
    spatialWkt: "",
    page: 1,
    top: 0,
    base: 0,
  });
  const [dataDetail, setDataDetail] = useState<any>();
  const [isShowDetail, setShowDetail] = useState(false);
  const [currentTab, setCurrentTab] = useState("dataAtom");
  useEffect(() => {
    if (currentSubject && showPanel === "discipline") {
      const paramData = {
        keywords: params.keyword,
        subjectId: currentSubject.id,
        spatial: params.spatialWkt,
        // geologicAge: [params.top, params.base],
        top: params.top ? params.top : "",
        base: params.base ? params.base : "",
      };
      const param = {
        pageSize: 10,
        pageNum: params.page,
      };
      if (currentTab === "dataAtom") {
        runAtom(param, paramData);
      } else {
        runDataSet(param, paramData);
      }
    }
  }, [currentSubject, showPanel, currentTab, params]);

  useEffect(() => {
    if (params.page !== 1) {
      setParams((old) => ({ ...old, page: 1 }));
    }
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
  const toShowDetail = async (id: any, type: any) => {
    if (type === "dataSet") {
      const setDetail = await getDataSetDetail(id).catch((cat) => {});
      setDataDetail(setDetail.data.data);
      setShowDetail(true);
    } else {
      const atomDetail = await getAtomDetail(id).catch((cat) => {});
      setDataDetail(atomDetail.data.data);
      setShowDetail(true);
    }
  };

  return (
    <>
      <div className="text-sm text-white/[0.8]">{currentSubject.name}</div>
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
            ? atomData?.data.total
            : dataSetData?.data.total}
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
                {dataSetLoading ? (
                  <TemplateSkeleton />
                ) : (
                  dataSetData?.data.rows?.map((item: any, index: number) => (
                    <AtomLi
                      showDetail={toShowDetail}
                      type="dataSet"
                      data={item}
                      key={nanoid()}
                    />
                  ))
                )}
              </div>
            </TabPane>
            <TabPane tab="DataAtom" itemKey="dataAtom">
              <div
                className={cn("h-full overflow-y-auto flex flex-col gap-2 p-2")}
              >
                {atomLoading ? (
                  <TemplateSkeleton />
                ) : (
                  atomData?.data?.rows?.map((item: any, index: number) => (
                    <AtomLi
                      type="dataAtom"
                      data={item}
                      showDetail={toShowDetail}
                      key={`${item.layerName}-${index}`}
                    />
                  ))
                )}
              </div>
            </TabPane>
          </Tabs>
        </div>
        <div className={style.pagination}>
          <Pagination
            currentPage={params.page}
            total={
              currentTab === "dataSet"
                ? dataSetData?.data.total
                : atomData?.data.total
            }
            pageSize={10}
            onPageChange={(page: number) => {
              setParams((old) => ({ ...old, page }));
            }}
            size="small"
          ></Pagination>
        </div>
      </div>

      <Modal
        visible={isShowDetail}
        closeOnEsc={true}
        onCancel={() => setShowDetail(false)}
        hasCancel={false}
        width={"660px"}
        className={style.detailModel}
      >
        <SubjectDetail data={dataDetail} type={currentTab} />
      </Modal>

      {/* {isShowDetail ? (
        <div
          className={cn(
            "fixed left-[60%] -translate-x-1/2 top-1/2 -translate-y-1/2 bg-component-background p-4 z-22 rounded-lg animate-faster animate-fadeIn",
            !isShowDetail && "hidden",
          )}
        >
          <CloseBtn
            onClick={() => {
              setShowDetail(false);
            }}
          />
          <SubjectDetail data={dataDetail} type={currentTab} />
        </div>
      ) : (
        ""
      )} */}
    </>
  );
};

export default ActiveSubject;
