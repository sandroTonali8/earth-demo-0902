import { InputNumber, Select, Switch } from "@douyinfe/semi-ui";
import React, { InputHTMLAttributes, useEffect, useRef, useState } from "react";

import Icons from "@/components/Icons";

import style from "./index.module.scss";

import TimeSlider from "./TimeSlider";

//深时旋转时间轴：输入一个函数来处理返回值cvalue固定为[0,541]的整数。
type RoatateTimeLineProps = {
  onChange: (cvalue: number) => void;
};

const RoatateTimeLine = (props: RoatateTimeLineProps) => {
  const { onChange } = props;
  const [play, setPlay] = useState(false);
  const [rewind, setRewind] = useState(false);
  const [toValue, setToValue] = useState(0);
  const [speed, setSpeed] = useState(1);
  const maInput = useRef<HTMLInputElement>(null);
  const speedSelect = useRef<HTMLSelectElement>(null);

  const speedOpts = [
    {
      value: "0.25",
      label: "0.25x",
    },
    {
      value: "0.5",
      label: "0.5x",
    },
    {
      value: "1",
      label: "1x",
    },
    {
      value: "2",
      label: "2x",
    },
    {
      value: "4",
      label: "4x",
    },
  ];

  return (
    <div className="bg-gradient-to-t from-[#142428]/80 to-[#142428]/0 absolute w-[calc(100%-222px)] h-[80px] bottom-0 flex justify-center items-center">
      <div className="absolute top-[-30px] left-[20px] h-[40px] w-[300px] rounded-[15px] flex justify-around items-center">
        <div className="bg-[#142428]/80 w-[80px] h-[30px] rounded-[15px] flex justify-center items-center">
          <Select
            defaultValue={"1"}
            className={style.mySelect}
            style={{
              width: 45,
              height: 20,
              background: "#FFF",
              color: "#fff",
              overflow: "hidden",
            }}
            optionList={speedOpts}
          ></Select>

          <Icons.SpeedSelect className="w-[30px]" />
        </div>
        <div className="bg-[#142428]/80 w-[100px] h-[30px] rounded-[15px] flex justify-center items-center">
          <InputNumber
            id="ma-input"
            placeholder="Ma"
            innerButtons={true}
            size="small"
            min={0}
            max={541}
            style={{
              width: 52,
              height: 20,
              borderRadius: 10,
              overflow: "hidden",
            }}
            ref={maInput}
            onChange={() => {
              if (maInput.current) {
                if (Number(maInput.current.value) < 0)
                  maInput.current.value = "0";
                else if (Number(maInput.current.value) > 541)
                  maInput.current.value = "541";
                //setToValue((old) => (old = Number(maInput.current.value)));
              }
            }}
          />
          <div
            className="text-white/80 font-[400] text-[13px] text-center w-[43px] cursor-pointer hover:text-[#F05A28] duration-100"
            onClick={() => {
              if (maInput.current) {
                setToValue(
                  (old) =>
                    (old = Number(
                      maInput.current !== null ? maInput.current.value : 0,
                    )),
                );
              }
            }}
          >
            Jump
          </div>
        </div>
        <div className="bg-[#142428]/80 w-[86px] h-[30px] rounded-[15px] flex justify-center items-center">
          <div className="w-[33px] flex justify-around items-center">
            {play ? (
              <Switch
                size="small"
                checked={rewind}
                onChange={(v, e) => setRewind(v)}
                disabled
              ></Switch>
            ) : (
              <Switch
                size="small"
                checked={rewind}
                onChange={(v, e) => setRewind(v)}
              ></Switch>
            )}
          </div>
          <div className="text-white/80 font-[400] text-[13px] text-center w-[43px]">
            Rewind
          </div>
        </div>
      </div>
      <div
        className="bg-[#F05A28] cursor-pointer absolute left-[20px] h-[40px] w-[40px] rounded-[20px] flex justify-center items-center"
        onClick={() => setPlay((old) => !old)}
      >
        {play ? (
          <svg width="15" height="15" xmlns="http://www.w3.org/2000/svg">
            <g id="Layer_1">
              <title>Layer 1</title>
              <rect
                rx="3"
                id="svg_1"
                height="15"
                width="15"
                y="0"
                x="0"
                stroke-width="0"
                stroke="#000"
                fill="#ffffff"
              />
            </g>
          </svg>
        ) : (
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M16.2725 8.97538C13.4452 7.0505 8.31518 4.16986 5.39453 2.3828C4.19426 1.62708 3.18959 1.93381 3.09179 3.26744C3.02067 6.84157 3.09179 13.7364 3.09179 17.3684C3.15403 18.7242 4.3454 18.902 5.38119 18.3552C8.30184 16.5904 13.3163 13.5497 16.2503 11.776C16.228 11.7627 18.4774 10.5268 16.2725 8.97538Z"
              fill="white"
            />
          </svg>
        )}
      </div>
      <TimeSlider
        defaultValue={toValue / 541}
        onChange={onChange}
        play={play}
        rewind={rewind}
        speed={speed}
      />
    </div>
  );
}; // RotateTimeLine组件
export default RoatateTimeLine;
