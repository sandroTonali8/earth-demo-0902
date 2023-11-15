import React, { useState } from "react";

import TimeSlider from "./TimeSlider";

//时间轴整体
type RoatateTimeLineProps = {
  value?: number;
  onChange: (cvalue: number) => void;
};

const RoatateTimeLine = (props: RoatateTimeLineProps) => {
  const { value, onChange } = props;
  const [play, setPlay] = useState(false);
  return (
    <div className="bg-gradient-to-t from-[#142428]/80 to-[#142428]/0 absolute w-[100%] h-[80px] bottom-0 flex justify-center items-center">
      <button
        className="bg-[#F05A28] absolute left-[20px] h-[40px] w-[40px] rounded-[20px] flex justify-center items-center"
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
      </button>
      <TimeSlider onChange={onChange} play={play} />
    </div>
  );
}; // RotateTimeLine组件
export default RoatateTimeLine;
