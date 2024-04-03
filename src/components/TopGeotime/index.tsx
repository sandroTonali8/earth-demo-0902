import { Tooltip } from "@douyinfe/semi-ui";
import { GeoTimeScale } from "@zjugis/geo-timeline";
import { useAtom } from "jotai";
import { divide, uniqueId } from "lodash";
import { useEffect, useMemo, useRef, useState } from "react";

import { geotimeAtom } from "@/globals/geotime";
import { useLayer } from "@/hooks/use-layer";
import { getGeoTimeScale } from "@/services/geoTime";
import { cn } from "@/utils/shadcn";

import style from "./index.module.scss";

export default function TopGeotime() {
  const [Geotime, setGeotime] = useAtom(geotimeAtom);
  const { allLayers } = useLayer();

  const setTime = (val: { start: number; end: number }) => {
    setVal1(val.start);
    setVal2(val.end);
  };

  const [isSame, setSame] = useState(false);
  const [val1, setVal1] = useState(0);
  const [val2, setVal2] = useState(0);
  // const [newLL, setnewLL] = useState([]);

  const geotimeLine = useRef<GeoTimeScale>();
  const id = uniqueId();

  useEffect(() => {
    const element = document.getElementById(id);
    if (!element?.clientWidth) return;
    element.innerHTML = "";

    const timeScale = getGeoTimeScale();

    geotimeLine.current = new GeoTimeScale(element, timeScale, {
      // intervalSum: (d) => (d.leaf ? 1 : 0),
      onChange: (val) => {
        setGeotime({ start: val.data.start, end: val.data.end });
      },
      height: 140,
      tickLength: 10,
      neighborWidth: 80,
    });
    setGeotime({ start: 0, end: 0 });
    // setnewA()
  }, []);

  useEffect(() => {
    const _times = [] as any[];
    allLayers.forEach((item) => {
      if (item.layer) {
        _times.push(item.layer.geologicAge || 0);
      }
    });
    setGeo(_times);
    setSame(_times.every((element) => element === _times[0]));
  }, [allLayers.length]);

  // const setnewA = () => {
  //   let aab = [3,0];
  //   let newA = []
  //   aab.forEach((item) => {
  //       newA.push({
  //         layer: {
  //           geologicAge: item
  //         }
  //       })
  //   })
  //   setnewLL(newA)
  // };

  const setGeo = (list: any[]) => {
    const unique = Array.from(new Set(list));
    if (unique.length > 1) {
      const max = Math.max(...unique);
      const min = Math.min(...unique);
      setTime({ start: max, end: min });
    } else {
      setTime({ start: 0, end: 0 });
    }
  };

  // const setTooltip = (list: any[]) => {
  //   return (
  //     <Tooltip
  //       key={""}
  //       content={
  //         <div>
  //           {list.map((item) => {
  //             const text = `${item.layer.layerName}: ${
  //               item.layer.geologicAge || 0
  //             }`;
  //             return <div>{text}</div>;
  //           })}
  //         </div>
  //       }
  //     >
  //       <div className={style.lineboxBg}></div>
  //     </Tooltip>
  //   );
  // };

  const beyondArrows = (list: any[]) => {
    return (
      <Tooltip
        key={""}
        className={"arrwTool"}
        content={
          <div>
            {list.map((item) => {
              const text = `${item.layer.layerName}: ${
                item.layer.geologicAge || 0
              }`;
              return <div>{text}</div>;
            })}
          </div>
        }
      >
        <div
          className={style.arrow}
          style={{
            left: `${102}%`,
            cursor: "pointer",
          }}
        ></div>
      </Tooltip>
    );
  };

  const lineList = [500, 450, 400, 350, 300, 250, 200, 150, 100, 50, 0]; // 注意要把时间轴第一个数拿出来放lineStart
  const lineStart = 541; // 这是时间轴第一个数
  const TimeLine = useMemo(() => {
    let firstI = 0;
    let widthI = 0;
    let firstL = 0;
    let secendL = 0;
    let lightW = 0;
    // const arrowList: any[] = [];
    lineList.map((item, index) => {
      const showTip1 =
        (!index && val1 > lineList[0]) ||
        (index && val1 >= item && val1 <= lineList[index - 1]);
      const showTip2 =
        (!index && val2 > lineList[0]) ||
        (index && val2 >= item && val2 <= lineList[index - 1]);
      const left = !index ? lineStart : lineList[index - 1];
      const right = !index ? lineList[0] : item;
      if (showTip1) {
        firstI = index;
        firstL = ((left - val1) * 100) / (left - right);
        if (val2 == 0) {
          widthI = lineList.length - firstI - 1;
          lightW = widthI * 100 + (100 - firstL) + 2;
        }
      }
      if (showTip2) {
        widthI = index - firstI - 1;
        secendL = ((left - val2) * 100) / (left - right);
        if (widthI < 0) {
          lightW = secendL - firstL;
        } else {
          lightW = widthI * 100 + secendL + (100 - firstL);
        }
      }
      if (val1 < lineList[lineList.length - 1]) {
        lightW = 2;
        firstL = 101;
      }
    });
    return (
      <div className={style.timeLine}>
        {lineList.map((item, index) => {
          const showTip1 =
            (!index && val1 > lineList[0]) ||
            (index && val1 > item && val1 <= lineList[index - 1]) ||
            (index == lineList.length - 1 &&
              val1 < lineList[lineList.length - 1] &&
              !!(val1 + val2));
          // console.log(index,val1,item,lineList[index - 1], index && val1 >= item, val1 <= lineList[index - 1]);
          const bigN = lineList[index - 1] || lineStart;
          const beyondList: any[] = [];
          return (
            <div className={style.linebox} key={item}>
              <div className={style.scale}></div>
              {/* {!index ? (
                <span className={style.number1}>{lineStart}</span>
              ) : (
                ""
              )} */}
              {allLayers.map((layer) => {
                const _time = layer.layer.geologicAge || 0;
                if (
                  allLayers.length == 2 &&
                  (allLayers[0].layer.geologicAge || 0) !==
                    (allLayers[1].layer.geologicAge || 0)
                ) {
                  return "";
                }
                // console.log(222,_time,(_time > item && _time < bigN),_time === item)
                if (
                  (_time > item && _time < bigN) ||
                  _time === item ||
                  (_time === lineStart && !index)
                ) {
                  // arrowList.push(layer);
                  if (
                    allLayers.length > 2 &&
                    [val1, val2].includes(_time) &&
                    !isSame
                  ) {
                    return "";
                  }
                  const _left =
                    _time === item
                      ? 0
                      : bigN === _time
                        ? 100
                        : ((_time - item) / (bigN - item)) * 100;
                  return (
                    <div
                      className={style.arrow}
                      style={{
                        left: `${_time ? 100 - _left : 98}%`,
                      }}
                    >
                      <div
                        className={
                          _time
                            ? _time > 538
                              ? style.arrowTipM
                              : style.arrowTip
                            : style.arrowTip0
                        }
                        style={{
                          opacity: allLayers.length > 3 && !isSame ? 0 : 1,
                        }}
                      >
                        {_time}
                      </div>
                    </div>
                  );
                } else if (_time < 0 && index === lineList.length - 1) {
                  beyondList.push(layer);
                  return beyondArrows(beyondList);
                } else {
                  return "";
                }
              })}
              {/* {arrowList.length ? setTooltip(arrowList) : ""} */}
              <span className={style.number}>{item}</span>
              <div
                className={style.lightBlock}
                style={{
                  opacity: showTip1 ? 1 : 0,
                  left: `${firstL}%`,
                  width: `${lightW}%`,
                  paddingRight: `${widthI + 1 ? (widthI + 1) * 2 : 0}px`,
                }}
              >
                <div
                  className={cn(style.firstTip)}
                  style={{
                    left:
                      val1 <= lineStart && val1 >= 539
                        ? 8 - (lineStart - val1) + "px"
                        : lightW < 43
                          ? "50%"
                          : 0,
                  }}
                >
                  <span>{lightW < 43 ? `${val1}~${val2}` : val1}</span>
                </div>
                {lightW >= 43 ? (
                  <div
                    className={style.nextTip}
                    style={{
                      right: val2 <= 2 && val2 >= 0 ? 5 - val2 + "px" : 0,
                    }}
                  >
                    {" "}
                    {val2}{" "}
                  </div>
                ) : (
                  ""
                )}
              </div>
            </div>
          );
        })}
      </div>
    );
  }, [allLayers.length, val1, val2]);

  return (
    <div className="w-full h-full overflow-hidden">
      <div className={"h-[1.25rem] bg-[#1C2C35] relative " + style.timeLineBox}>
        {" "}
        {TimeLine}
      </div>
      {/* <div className="w-full h-[140px] bg-[#2B2D31]" id={id} /> */}
      <div className="w-full h-full overflow-hidden bg-[#2B2D31]" id={id} />
    </div>
  );
}
