import { IconLoading, IconSpin, IconTickCircle } from "@douyinfe/semi-icons";
import { Image, Toast } from "@douyinfe/semi-ui";
import { useAtom } from "jotai";
import { useMemo, useState } from "react";

import Icons from "@/components/Icons";
import { openDoubleLayerManage, openLayerManage } from "@/event";
import { doubleEarth } from "@/globals/earth";
import { doubleLayerItemsAtom } from "@/globals/layerItems";
import { reporterAtom } from "@/globals/reporter";
import { useDataSet } from "@/hooks/use-dataset";
import { useLayer } from "@/hooks/use-layer";
import useShowDoubleEarth from "@/hooks/use-show-double-earth";
import useT from "@/hooks/use-t";
import {
  batchAtomDetail,
  getAtomDetail,
  getCaseDatasetDetail,
  getCaseDetail,
  getDataSetDetail,
} from "@/services/search";
import { preHandleAtom, preHandleDataSet } from "@/utils/preHandleLayer";
import { cn } from "@/utils/shadcn";

import style from "./index.module.scss";

import Tooltip from "../Tooltip";

import type { Layer } from "@/typings/layer";

const AtomLi = ({
  data,
  type,
  showPanel = "discipline",
  showDetail,
}:
  | {
      data: API.DataListLiType;
      type: "dataAtom";
      showPanel?: "discipline" | "cases" | "user";
      showDetail?: (id: number, type: string) => void;
    }
  | {
      data: API.DataListLiType;
      type: "dataSet";
      showDetail?: (id: number, type: string) => void;
      showPanel?: "discipline" | "cases";
    }) => {
  const t = useT("map.SubjectTool");

  const { addLayer, allLayers, removeLayer } = useLayer();
  const {
    addLayer: addDoubleLayer,
    allLayers: allDoubleLayers,
    removeLayer: removeDoubleLayer,
  } = useLayer({
    earth: doubleEarth,
    atom: doubleLayerItemsAtom,
  });

  const { addDataSet, dataSet, removeDataSetById } = useDataSet();
  const [reporter] = useAtom(reporterAtom);

  const [iconLoading, setIconLoading] = useState({
    first: false,
    double: false,
  });

  const showDoubleEarth = useShowDoubleEarth();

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
    return data.cover ?? "/default.jpg";
  }, [data]);

  const isRepository = useMemo(() => {
    return data?.tagNameList?.includes("Repository");
  }, [data]);

  const isCanToBall = useMemo(() => {
    const { type } = data;
    const canArr = [20003, 20006, 60001];
    return !(type && !canArr.includes(type));
  }, [data]);

  const toolTipText = useMemo(() => {
    return showDoubleEarth
      ? isAdded
        ? t("removeFromLeft")
        : t("add2left")
      : isAdded
        ? type === "dataSet"
          ? t("removeDataset")
          : t("remove")
        : type === "dataSet"
          ? t("addDataSet")
          : t("add");
  }, [showDoubleEarth, isAdded, type]);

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

  const getDataSetLayer = async (id: number, ball: "first" | "double") => {
    if (showPanel === "discipline") {
      const setDetail = await getDataSetDetail(id).catch((cat) => {
        setIconLoading((old) => ({
          ...old,
          [ball]: false,
        }));
      });
      if (setDetail) {
        const { data: detailData } = setDetail.data;
        if (!detailData.ext.childrenTotal) {
          setIconLoading((old) => ({
            ...old,
            [ball]: false,
          }));
          return;
        }
        const { children } = detailData.ext;
        const ids = children.map((item) => item.id);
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
            addDataSet(setData).then((res) => {
              openLayerManage();
            });
          })
          .finally(() => {
            setIconLoading((old) => ({
              ...old,
              [ball]: false,
            }));
          });
      }
    } else {
      const setDetail: any = await getCaseDatasetDetail(String(id));
      const setData = {
        id: "" + setDetail.id,
        name: setDetail.title,
        desc: setDetail.desc,
        tags: setDetail?.tags,
        geologicAge: [],
        layers: setDetail.children,
        method: setDetail.method,
      };
      addDataSet(setData).finally(() => {
        setIconLoading((old) => ({
          ...old,
          [ball]: false,
        }));
      });
    }
  };

  const iconClick = async (ballIndex: "first" | "double") => {
    if (!isCanToBall) {
      Toast.info(t("waitPublication"));
      return;
    }

    setIconLoading((old) => ({
      ...old,
      [ballIndex]: true,
    }));
    if (type === "dataAtom") {
      if (ballIndex === "first") {
        if (!isAdded) {
          const layerData = await getAtomLayer(data.id, ballIndex);
          addLayer(layerData as Layer.Layer).then(() => {
            setIconLoading((old) => ({
              ...old,
              [ballIndex]: false,
            }));
            openLayerManage();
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
          addDoubleLayer(layerData as Layer.Layer, {
            zoom: false,
          }).then(() => {
            setIconLoading((old) => ({
              ...old,
              [ballIndex]: false,
            }));
            openDoubleLayerManage();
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
        getDataSetLayer(data.id, ballIndex);
      } else {
        removeDataSetById("" + data.id);
        setIconLoading((old) => ({
          ...old,
          [ballIndex]: false,
        }));
      }
    }
    const functionId = isAdded
      ? "EarthExplorer_secondaryTree_remooveData"
      : showPanel === "user"
        ? "EarthExplorer_user_add"
        : "EarthExplorer_secondaryTree_addData";

    reporter?.sendClkEvent("clk", functionId, {
      currentType: type,
      currentBall: ballIndex,
      data,
    });
  };

  const toShowDetail = (id: number) => {
    reporter?.sendClkEvent("clk", "EarthExplorer_secondaryTree_detail", {
      id,
      type,
    });
    showDetail?.(id, type);
  };

  return (
    <>
      <div
        className={cn(
          "text-white px-2 w-full rounded-md bg-[var(--card-background)] flex items-center justify-between cursor-auto transition-colors duration-75 hover:bg-[#344650]/80 ",
          style.atomli,
        )}
      >
        <div className="flex items-center justify-between">
          <Image className="min-w-[80px]" src={thumbnail} />
          <div className="flex flex-col h-full min-h-[6rem] gap-2 py-3 justify-between mx-2">
            {isRepository ? (
              <Tooltip content={<div>{t("selfBuilt")}</div>}>
                <div
                  title={data.title}
                  className={cn(
                    "text-sm line-clamp-3 cursor-pointer break-word text-primary",
                  )}
                  onClick={() => {
                    toShowDetail(data.id);
                  }}
                >
                  {data.title}
                </div>
              </Tooltip>
            ) : (
              <div
                title={data.title}
                className={cn("text-sm line-clamp-3 cursor-pointer break-word")}
                onClick={() => {
                  toShowDetail(data.id);
                }}
              >
                {data.title}
              </div>
            )}

            <div className="flex flex-wrap">
              {data?.tagNameList?.map((item: string) => {
                return item !== "LinkData" ? (
                  <div
                    title={item}
                    key={item}
                    className="text-xs line-clamp-1 mr-1 mb-1 p-1 text-white/[0.5] rounded-md border border-white border-opacity-10"
                  >
                    {item}
                  </div>
                ) : (
                  ""
                );
              })}
            </div>
            {["cases", "user"].includes(showPanel) && (
              <div className="w-7">
                <Tooltip content={t("goMydde")}>
                  <div
                    className={cn(
                      "w-6 h-5 flex cursor-pointer rounded-md items-center justify-center bg-[var(--semi-color-primary)]",
                    )}
                    onClick={() => {
                      if (data?.myddeUrl) {
                        reporter?.sendClkEvent(
                          "clk",
                          "EarthExplorer_secondaryTree_relate",
                          {
                            data,
                          },
                        );
                        window.open(data?.myddeUrl);
                      } else {
                        Toast.info("Waiting for publication");
                      }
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
          <Tooltip content={toolTipText}>
            <div
              className={cn(
                "h-[28px] w-[28px] flex justify-center items-center rounded-md hover:bg-white/[0.3] cursor-pointer",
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
                  "h-[28px] w-[28px] flex justify-center items-center rounded-md hover:bg-white/[0.3] cursor-pointer",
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
    </>
  );
};

export default AtomLi;
