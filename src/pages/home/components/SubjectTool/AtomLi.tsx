import useUrlState from "@ahooksjs/use-url-state";
import { IconLoading, IconSpin, IconTickCircle } from "@douyinfe/semi-icons";
import { Image } from "@douyinfe/semi-ui";
import { useMemo, useState } from "react";

import CloseBtn from "@/components/CloseBtn";
import Icons from "@/components/Icons";
import Tooltip from "@/components/Tooltip";
import { useDataSet } from "@/hooks/use-dataset";
import { useDoubleLayer } from "@/hooks/use-double-layer";
import { useLayer } from "@/hooks/use-layer";
import useT from "@/hooks/use-t";
import {
  batchAtomDetail,
  getAtomDetail,
  getCaseDetail,
  getDataSetDetail,
} from "@/services/search";
import { preHandleAtom, preHandleDataSet } from "@/utils/preHandleLayer";
import { cn } from "@/utils/shadcn";

import style from "./index.module.scss";

import SubjectDetail from "./SubjectDetail";

import type { Layer } from "@/typings/layer";

const AtomLi = ({
  data,
  type,
  showPanel = "discipline",
}:
  | {
      data: API.DataListLiType;
      type: "dataAtom";
      showPanel?: "discipline" | "cases";
    }
  | {
      data: API.DataListLiType;
      type: "dataSet";
      showPanel?: "discipline" | "cases";
    }) => {
  const t = useT("map.SubjectTool");
  const [queryParams] = useUrlState();

  const { addLayer, allLayers, removeLayer } = useLayer();
  const {
    addLayer: addDoubleLayer,
    allLayers: allDoubleLayers,
    removeLayer: removeDoubleLayer,
  } = useDoubleLayer();

  const { addDataSet, dataSet, removeDataSetById } = useDataSet();
  const [iconLoading, setIconLoading] = useState({
    first: false,
    double: false,
  });
  const [DataDetail, setDataDetail] = useState(null);

  const showDoubleEarth = useMemo(() => {
    return !(queryParams.double === "false");
  }, [queryParams.double]);

  const isAdded = useMemo(() => {
    return type === "dataAtom"
      ? allLayers.findIndex((item) => item.id === "" + data.id) > -1
      : dataSet.findIndex((item) => item.id === "" + data.id) > -1;
  }, [allLayers, dataSet, data]);

  const isDoubleAdded = useMemo(() => {
    return type === "dataAtom"
      ? allDoubleLayers.findIndex((item) => item.id === "" + data.id) > -1
      : false;
  }, [allDoubleLayers, data]);

  const thumbnail = useMemo(() => {
    // if (type === "dataAtom") {
    //   return data?.image ? data?.image : "/default.jpg";
    // }
    // if (type === "dataSet") {
    //   return data?.thumbnailUrl ? data?.thumbnailUrl : "/default.jpg";
    // }
    return "/default.jpg";
  }, [data]);

  const getAtomLayer = async (id: number, ball: "first" | "double") => {
    if (showPanel === "discipline") {
      const atomDetail = await getAtomDetail(id).catch((cat) => {
        setIconLoading((old) => ({
          ...old,
          [ball]: false,
        }));
      });
      if (atomDetail) {
        const { data: detailData } = atomDetail.data;
        return preHandleAtom(detailData);
      }
    } else {
      const atomDetail = await getCaseDetail(String(id));
      return atomDetail;
    }
  };

  const iconClick = async (ballIndex: "first" | "double") => {
    setIconLoading((old) => ({
      ...old,
      [ballIndex]: true,
    }));
    if (type === "dataAtom") {
      if (ballIndex === "first") {
        if (!isAdded) {
          const layerData = await getAtomLayer(data.id, ballIndex);
          addLayer(layerData).then(() => {
            setIconLoading((old) => ({
              ...old,
              [ballIndex]: false,
            }));
          });
        } else {
          removeLayer("" + data?.id).then(() => {
            setIconLoading((old) => ({
              ...old,
              [ballIndex]: false,
            }));
          });
        }
      }
      if (ballIndex === "double") {
        if (!isDoubleAdded) {
          const layerData = await getAtomLayer(data.id, ballIndex);
          addDoubleLayer(layerData, {
            zoom: false,
          }).then(() => {
            setIconLoading((old) => ({
              ...old,
              [ballIndex]: false,
            }));
          });
        } else {
          removeDoubleLayer("" + data?.id).then(() => {
            setIconLoading((old) => ({
              ...old,
              [ballIndex]: false,
            }));
          });
        }
      }
    }
    if (type === "dataSet") {
      if (!isAdded) {
        const setDetail = await getDataSetDetail(data.id).catch((cat) => {
          setIconLoading((old) => ({
            ...old,
            [ballIndex]: false,
          }));
        });
        if (setDetail) {
          const { data: detailData } = setDetail.data;
          if (!detailData.childrenTotal) {
            setIconLoading((old) => ({
              ...old,
              [ballIndex]: false,
            }));
            return;
          }
          const ids = detailData.children.map((item) => item.id);
          const idsData = await batchAtomDetail(ids)
            .then((res) => {
              const layers = preHandleDataSet(res.data.data);
              const setData = {
                id: "" + detailData.id,
                name: detailData.title,
                desc: detailData.desc,
                tags: detailData.tags,
                geologicAge: [],
                layers,
                method: layers[0].method,
              };
              addDataSet(setData);
            })
            .finally(() => {
              setIconLoading((old) => ({
                ...old,
                [ballIndex]: false,
              }));
            });
        }
      } else {
        removeDataSetById("" + data.id);
        setIconLoading((old) => ({
          ...old,
          [ballIndex]: false,
        }));
      }
    }
  };

  const showDetail = async () => {
    return;
    // 暂时隐藏
    if (type === "dataSet") {
      const setDetail = await getDataSetDetail(data.id).catch((cat) => {});
      setDataDetail(setDetail.data.data);
    } else {
      const atomDetail = await getAtomDetail(data.id).catch((cat) => {});
      setDataDetail(atomDetail.data.data);
    }
  };

  return (
    <>
      <div
        className={cn(
          "text-white px-2 w-full rounded-md bg-[#444F52]/90 flex items-center justify-between cursor-auto transition-colors duration-75 hover:bg-[#444F52]",
          style.atomli,
        )}
      >
        <div className="flex items-center justify-between">
          <Image className="min-w-[80px]" src={thumbnail} />
          <div className="flex flex-col h-full min-h-[6rem] gap-2 py-3 justify-between mx-2">
            <div
              title={type === "dataAtom" ? data.title : data.title}
              className="text-sm line-clamp-3 cursor-pointer"
              onClick={() => {
                showDetail();
              }}
            >
              {type === "dataAtom" ? data.title : data.title}
            </div>
            <div className="flex flex-wrap">
              {data.tags?.split(",").length &&
                data.tags?.split(",").every((item) => !!item) &&
                data.tags
                  ?.split(",")
                  .splice(0, 4)
                  .map((item: string) => (
                    <div
                      title={item}
                      key={item}
                      className="text-xs truncate mr-1 mb-1 p-1 text-white/[0.5] rounded-md border border-white border-opacity-10"
                    >
                      {item}
                    </div>
                  ))}
            </div>
            {showPanel === "cases" && (
              <div className="w-7">
                <Tooltip content={t("goMydde")}>
                  <div
                    className={cn(
                      "w-6 h-5 flex cursor-pointer rounded-md items-center justify-center bg-[var(--semi-color-primary)]",
                    )}
                    onClick={() => {
                      window.open(data?.myddeUrl);
                    }}
                  >
                    <Icons.LinkMyDDE className="w-5 h-4" />
                  </div>
                </Tooltip>
              </div>
            )}
          </div>
        </div>
        <div className="h-full flex flex-col justify-end pb-3.5">
          <Tooltip
            content={
              showDoubleEarth
                ? isAdded
                  ? t("removeFromLeft")
                  : t("add2left")
                : isAdded
                  ? t("remove")
                  : t("add")
            }
          >
            <div
              className={cn(
                "p-1 rounded-md hover:bg-white/[0.3] cursor-pointer",
                isAdded &&
                  "h-[26px] w-[26px] flex justify-center items-center ",
              )}
              onClick={() => iconClick("first")}
            >
              {isAdded ? (
                // <IconCheckboxIndeterminate className="text-rose-600" />
                <IconTickCircle size="large" />
              ) : iconLoading.first ? (
                <IconSpin spin size="large" />
              ) : (
                <Icons.AddBtn className="w-[24px] h-[24px] font-bold" />
              )}
            </div>
          </Tooltip>

          {showDoubleEarth && type === "dataAtom" && (
            <Tooltip
              content={isDoubleAdded ? t("removeFromRight") : t("add2right")}
            >
              <div
                className={cn(
                  "p-1 rounded-md hover:bg-white/[0.3] cursor-pointer",
                  isDoubleAdded &&
                    "h-[26px] w-[26px] flex justify-center items-center ",
                )}
                onClick={() => {
                  iconClick("double");
                }}
              >
                {isDoubleAdded ? (
                  // <IconCheckboxIndeterminate className="text-rose-600" />
                  <IconTickCircle size="large" />
                ) : iconLoading.double ? (
                  <IconSpin spin size="large" />
                ) : (
                  <Icons.AddBtn className="w-[24px] h-[24px] font-bold" />
                )}
              </div>
            </Tooltip>
          )}
        </div>
      </div>

      {DataDetail ? (
        <div
          className={cn(
            "fixed left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 bg-component-background p-4 pt-8 z-20 rounded-lg animate-faster animate-fadeIn",
            !DataDetail && "hidden",
          )}
        >
          <CloseBtn
            onClick={() => {
              setDataDetail(null);
            }}
          />
          <SubjectDetail data={DataDetail} type={type} />
        </div>
      ) : (
        ""
      )}
    </>
  );
};

export default AtomLi;
