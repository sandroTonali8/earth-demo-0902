import React, { useEffect, useRef, useState } from "react";

//时间轴整体
type TimeSliderProps = {
  defaultValue?: number;
  value?: number;
  play?: boolean;
  rewind?: boolean;
  speed?: number;
  onChange: (cvalue: number) => void;
};

//时间轴整体
type TimeScaleProps = {
  content?: string;
  bright?: boolean;
  onClick?: () => void;
};

const TimeScale = (props: TimeScaleProps) => {
  const { content = "test", bright = true, onClick } = props;
  return (
    <div>
      <div className="flex justify-center items-center relative top-[6px]">
        <div className="absolute w-[1px] h-[10px] bg-white/50"></div>
      </div>
      <div
        className={`${
          bright ? "text-white" : "text-[#FFFFFF]/50"
        } leading-[16.8px] text-[12px] font-[400] text-center cursor-pointer relative top-[8px]`}
        onClick={onClick}
      >
        {content}
      </div>
    </div>
  );
};

const TimeSlider = (props: TimeSliderProps) => {
  const {
    defaultValue = 0,
    play = false,
    rewind = false,
    speed = 1,
    onChange,
  } = props;
  const [cvalue, setCvalue] = useState(0);
  const [btnOffsetX, setBtnOffsetX] = useState(-8);
  //const opValue = Math.round(cvalue * 541);
  const opValue = cvalue * 541;
  //计时器
  const cinterval = useRef<any>(null);

  //定义拉动条以及其相关变量的引用
  const scale = useRef<HTMLDivElement>(null);
  const scaleBtn = useRef<HTMLSpanElement>(null);
  const scaleInner = useRef<HTMLDivElement>(null);
  const title = useRef<HTMLDivElement>(null);

  //当单击、摁下、拖动、放开滑块时的事件
  //点击轨道时的事件（跳转到目标位置）
  const onMouseClick = (e: any) => {
    if (scale.current) {
      const toX = e.clientX - scale.current.getBoundingClientRect().left;
      //console.log(toX);
      const min = scale.current?.offsetLeft;
      const max = scale.current?.offsetWidth;
      setCvalue(Math.min(1, Math.max(0, (toX - min) / (max - min))));
      setBtnOffsetX(Math.min(max - 8, Math.max(-8, toX - min - 8)));
    }
  };
  const onMouseDown = (e: any) => {
    //首先触发点击的效果，让目标条移到当前位置。
    onMouseClick(e);
    document.addEventListener("mousemove", onMouseMove);
    document.addEventListener("mouseup", onMouseUp);
  };
  const onMouseMove = (e: any) => {
    //显示title
    showTitle(true);
    e.preventDefault();
    if (scale.current) {
      const min = scale.current?.offsetLeft;
      const max = scale.current?.offsetWidth;
      const toX = e.clientX - scale.current.getBoundingClientRect().left;
      setCvalue(Math.min(1, Math.max(0, (toX - min) / (max - min))));
      setBtnOffsetX(Math.min(max - 8, Math.max(-8, toX - min - 8)));
    }
  };
  const onMouseUp = (e: any) => {
    //隐藏title
    showTitle(false);
    document.removeEventListener("mousemove", onMouseMove);
  };

  //计算title的函数，目前仅为输出cvalue的值
  const generateTitle = (cvalue: number) => {
    return Math.round(cvalue * 541) + "Ma";
  };

  //控制title显影
  const showTitle = (active: boolean) => {
    if (title.current) {
      if (active) {
        title.current.style.opacity = "1";
      } else {
        title.current.style.opacity = "0";
      }
    }
  };

  //移动到指定年份的函数
  const moveToYear = (year: number) => {
    if (scale.current) {
      const value = year / 541;
      const min = scale.current?.offsetLeft;
      const max = scale.current?.offsetWidth;
      setCvalue(Math.min(1, Math.max(0, value)));
      setBtnOffsetX(Math.min(max - 8, Math.max(-8, (max - min) * value - 8)));
    }
  };

  //当cvalue发生变化时，执行传入的onChange函数。
  useEffect(() => {
    onChange(opValue);
  }, [opValue]);

  //当输入值发生变化时重新渲染
  useEffect(() => {
    moveToYear(defaultValue * 541);
  }, [defaultValue]);

  //播放器功能
  useEffect(() => {
    if (cinterval.current) {
      clearInterval(cinterval.current);
      cinterval.current = null;
    }
    if (play) {
      if (scale.current) {
        const min = scale.current.offsetLeft;
        const max = scale.current.offsetWidth;
        cinterval.current = setInterval(() => {
          setCvalue((old) => {
            if (!rewind && old >= 1) {
              return 0;
            } else if (rewind && old <= 0) {
              return 1;
            } else return rewind ? old - 0.001 * speed : old + 0.001 * speed;
          });
          setBtnOffsetX((old) => {
            if (!rewind && old >= max - min - 8) {
              return max - min - 8;
            } else if (rewind && old <= -8) {
              return -8;
            } else
              return rewind
                ? old - 0.001 * speed * (max - min)
                : old + 0.001 * speed * (max - min);
          });
          //console.log(speed);
        }, 40);
      }
    }
    return () => {
      console.log("over");
      clearInterval(cinterval.current);
      cinterval.current = null;
    };
  }, [play, speed]);

  return (
    <>
      <div
        id="scale_panel"
        className="w-[calc(100%-100px)] h-[35px] absolute left-[80px] bottom-[5px]"
      >
        <div>
          <div
            id="title"
            ref={title}
            className="w-[56px] h-[33px] absolute top-[-38px] left-[-28px] flex justify-center items-center p-0 m-0 opacity-0"
            style={{ left: `${btnOffsetX - 20}px` }}
            onMouseEnter={() => {
              showTitle(true);
            }}
            onMouseLeave={() => {
              showTitle(false);
            }}
          >
            <svg
              className="absolute"
              width="56"
              height="33"
              viewBox="0 0 56 33"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                fill-rule="evenodd"
                clip-rule="evenodd"
                d="M3 0C1.34315 0 0 1.34315 0 3V25C0 26.6569 1.34314 28 3 28H23.6863L28 32.3137L32.3137 28H53C54.6569 28 56 26.6569 56 25V3C56 1.34315 54.6569 0 53 0H3Z"
                fill="#F05A28"
              />
            </svg>
            <div className="absolute top-[6px] font-[400] text-[12px] text-center text-white">
              {generateTitle(cvalue)}
            </div>
          </div>
        </div>
        <div
          id="scale"
          className="bg-[#23383D]/80 top-0 w-[100%] h-[6px] rounded-lg absolute cursor-pointer"
          ref={scale}
          onClick={onMouseClick}
          onMouseDown={onMouseDown}
          onMouseEnter={() => {
            showTitle(true);
          }}
          onMouseLeave={() => {
            showTitle(false);
          }}
        >
          <div
            id="scale_inner"
            className={`bg-[#F05A28] w-[10%] h-[6px] rounded-lg absolute left-0 bottom-0`}
            ref={scaleInner}
            style={{ width: `${100 * cvalue}%` }}
          ></div>
          <span
            id="scale_btn"
            className="border-[#F05A28] opacity-[0] border-[6px] w-[16px] h-[16px] rounded-[8px] absolute left-[-8px] bottom-[-4px] cursor-pointer"
            ref={scaleBtn}
            style={{ left: `${btnOffsetX}px` }}
          ></span>
        </div>
        <div
          id="timeScale"
          className="flex justify-around absolute top-[6px] w-[100%]"
        >
          {
            <TimeScale
              content={"039 Modeling precipitation"}
              bright={cvalue >= 39 / 541 ? true : false}
              onClick={() => {
                moveToYear(39);
              }}
            />
          }
          {
            <TimeScale
              content={"116 Modeling precipitation"}
              bright={cvalue >= 116 / 541 ? true : false}
              onClick={() => {
                moveToYear(116);
              }}
            />
          }
          {
            <TimeScale
              content={"194 Modeling precipitation"}
              bright={cvalue >= 194 / 541 ? true : false}
              onClick={() => {
                moveToYear(194);
              }}
            />
          }
          {
            <TimeScale
              content={"271 Modeling precipitation"}
              bright={cvalue >= 271 / 541 ? true : false}
              onClick={() => {
                moveToYear(271);
              }}
            />
          }
          {
            <TimeScale
              content={"348 Modeling precipitation"}
              bright={cvalue >= 348 / 541 ? true : false}
              onClick={() => {
                moveToYear(348);
              }}
            />
          }
          {
            <TimeScale
              content={"425 Modeling precipitation"}
              bright={cvalue >= 425 / 541 ? true : false}
              onClick={() => {
                moveToYear(425);
              }}
            />
          }
          {
            <TimeScale
              content={"503 Modeling precipitation"}
              bright={cvalue >= 503 / 541 ? true : false}
              onClick={() => {
                moveToYear(503);
              }}
            />
          }
        </div>
      </div>
    </>
  );
};

export default TimeSlider;
