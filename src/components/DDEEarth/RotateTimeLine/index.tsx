import useUrlState from "@ahooksjs/use-url-state";
import { IconInfoCircle, IconPause, IconPlay } from "@douyinfe/semi-icons";
import {
  InputNumber,
  Popover,
  Radio,
  RadioGroup,
  Select,
  Switch,
} from "@douyinfe/semi-ui";
import { useAtom } from "jotai";
import { useEffect, useRef, useState } from "react";

import Icons from "@/components/Icons";
import { geoAgeAtom, geotimeAtom } from "@/globals/geotime";

import TimeSlider from "./TimeSlider";

type RoatateTimeLineProps = {
  maxAge?: number;
};

const RoatateTimeLine = (props: RoatateTimeLineProps) => {
  const { maxAge = 410 } = props;

  const [params, setParams] = useUrlState();
  const [geoTime] = useAtom(geotimeAtom);
  const [play, setPlay] = useState(true);
  const [rewind, setRewind] = useState(false);
  const [loop, setLoop] = useState(false);
  const [toValue, setToValue] = useAtom(geoAgeAtom);
  const [speed, setSpeed] = useState(1);
  const maInput = useRef<HTMLInputElement>(null);

  const [, setQueryParams] = useUrlState<Record<string, any>>({});

  useEffect(() => {
    if (!play && geoTime) {
      setToValue(geoTime.end);
    }
  }, [geoTime]);

  //如果播放完毕，根据是否循环，让播放器重新播放或暂停。
  useEffect(() => {
    if ((!rewind && toValue === maxAge) || (rewind && toValue === 0)) {
      if (loop) {
        setToValue((old) => (old = old === 0 ? maxAge : 0));
      } else setPlay(false);
    }
  }, [toValue]);

  const speedOpts = [
    {
      value: 0.25,
      label: "0.25x",
    },
    {
      value: 0.5,
      label: "0.5x",
    },
    {
      value: 1,
      label: "1x",
    },
    {
      value: 2,
      label: "2x",
    },
    {
      value: 4,
      label: "4x",
    },
  ];

  return (
    <div className="bg-[#1C2C35]/90 absolute w-full h-[106px] border border-[#384A54] rounded-md bottom-0 flex flex-col justify-between semi-always-dark pt-4">
      <TimeSlider
        value={toValue / maxAge}
        onChange={(val) => {
          setToValue(val * maxAge);
        }}
        play={play}
        rewind={rewind}
        speed={speed}
        maxAge={maxAge}
      />
      <div className="h-10 flex gap-0 items-center w-full relative border-t border-[#384A54] h-[3.125rem]">
        <div className="flex gap-1">
          <div className="h-8 px-2 flex gap-0 justify-center items-center">
            <Select
              defaultValue={"1"}
              style={{ background: "#5F6B70" }}
              optionList={speedOpts}
              onChange={(val) => {
                setSpeed(val as number);
              }}
              size="small"
            ></Select>
            <Icons.SpeedSelect className="w-[30px]" />
          </div>
          <div className="h-8 px-2 flex gap-0 justify-center items-center">
            <InputNumber
              id="ma-input"
              placeholder="Ma"
              innerButtons={true}
              size="small"
              className="w-16 h-5.5 bg-[#5F6B70] rounded-sm"
              min={0}
              max={maxAge}
              ref={maInput}
              onChange={() => {
                if (maInput.current) {
                  if (Number(maInput.current.value) < 0)
                    maInput.current.value = "0";
                  else if (Number(maInput.current.value) > maxAge)
                    maInput.current.value = "maxAge";
                  //setToValue((old) => (old = Number(maInput.current.value)));
                }
              }}
            />
            <div
              className="text-white font-[400] text-[13px] text-center px-2 cursor-pointer hover:text-[#F05A28] duration-100"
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

          <div className="px-2 h-8 flex justify-center items-center">
            <div className="w-[33px] flex justify-around items-center">
              {play ? (
                <Switch
                  size="small"
                  style={{ background: rewind ? "#F05A28" : "#5F6B70" }}
                  checked={rewind}
                  onChange={(v, e) => setRewind(v)}
                  disabled
                ></Switch>
              ) : (
                <Switch
                  size="small"
                  style={{ background: rewind ? "#F05A28" : "#5F6B70" }}
                  checked={rewind}
                  onChange={(v, e) => setRewind(v)}
                ></Switch>
              )}
            </div>
            <div className="text-white font-[400] text-[13px] text-center w-[43px]">
              Rewind
            </div>
          </div>

          <div className="px-2 h-8 flex justify-center items-center">
            <div className="w-[33px] flex justify-around items-center">
              {
                <Switch
                  size="small"
                  style={{ background: loop ? "#F05A28" : "#5F6B70" }}
                  checked={loop}
                  onChange={(v, e) => setLoop(v)}
                ></Switch>
              }
            </div>
            <div className="text-white font-[400] text-[13px] text-center w-[43px]">
              Loop
            </div>
          </div>

          <div className="h-8 px-2 flex items-center">
            <RadioGroup
              onChange={(e) => {
                setParams({ reconstructType: e.target.value });
              }}
              defaultValue={params.reconstructType ?? "Polygon"}
              direction="horizontal"
              className="flex-nowrap"
            >
              <Radio value={"Point"}>Point</Radio>
              <Radio value={"Polyline"}>Polyline</Radio>
              <Radio value={"Polygon"}>Polygon</Radio>
            </RadioGroup>
          </div>

          <div className="h-8 px-2 flex items-center">
            <RadioGroup
              onChange={(e) => {
                setParams({ reconstructModel: e.target.value });
              }}
              defaultValue={params.reconstructModel ?? "Matthews++"}
              direction="horizontal"
              className="flex-nowrap"
            >
              <Radio value={"Matthews++"}>
                <div className="flex gap-1 items-center">
                  <span>Matthews++</span>
                  <Popover
                    position="top"
                    className="!bg-transparent "
                    content={
                      <div className="max-w-sm bg-component-background rounded p-2 text-white">
                        The GPlates Plate Model data come from Matthews, K.J.
                        in&nbsp;
                        <a
                          href="https://www.earthbyte.org/global-plate-boundary-evolution-and-kinematics-since-the-late-paleozoic/"
                          target="_blank"
                          className="text-primary underline"
                        >
                          https://www.earthbyte.org/global-plate-boundary-evolution-and-kinematics-since-the-late-paleozoic/
                        </a>
                        <br></br>For more information about this resource, see
                        in&nbsp;
                        <a
                          href="https://www.sciencedirect.com/science/article/abs/pii/S0921818116302417?via%3Dihub"
                          target="_blank"
                          className="text-primary underline"
                        >
                          10.1016/j.gloplacha.2016.10.002
                        </a>
                      </div>
                    }
                  >
                    <IconInfoCircle />
                  </Popover>
                </div>
              </Radio>
              <Radio value={"Scotese"}>
                <div className="flex gap-1 items-center">
                  <span>Scotese</span>
                  <Popover
                    position="top"
                    className="!bg-transparent "
                    content={
                      <div className="max-w-sm bg-component-background rounded p-2 text-white">
                        The GPlates Plate Model data come from Christopher
                        R.Scotese in&nbsp;
                        <a
                          href="https://www.earthbyte.org/paleodem-resource-scotese-and-wright-2018/"
                          target="_blank"
                          className="text-primary underline"
                        >
                          https://www.earthbyte.org/paleodem-resource-scotese-and-wright-2018/
                        </a>
                        <br></br>For more information about this resource,
                        contact Christopher R. Scotese at&nbsp;
                        <a
                          href="mailto:cscotese@gmail.com"
                          className="text-primary underline"
                        >
                          cscotese@gmail.com
                        </a>
                        .
                      </div>
                    }
                  >
                    <IconInfoCircle />
                  </Popover>
                </div>
              </Radio>
            </RadioGroup>
          </div>
        </div>
        <div
          className="bg-[#F05A28] cursor-pointer text-white h-[30px] w-[30px] rounded-[15px] flex justify-center items-center ml-[2.875rem]"
          onClick={() => {
            //若处于播放完毕状态再点击播放，则回到开头重新播放；否则直接变更播放状态
            if ((!rewind && toValue === maxAge) || (rewind && toValue === 0)) {
              setToValue((old) => (old = old === 0 ? maxAge : 0));
              setPlay((old) => !old);
            } else setPlay((old) => !old);
          }}
        >
          {play ? <IconPause /> : <IconPlay />}
        </div>

        <Icons.Close
          className="text-xs text-white/70 absolute top-[1.1rem] right-4 cursor-pointer hover:text-primary font-semibold"
          onClick={() => {
            setQueryParams({
              deepTimeGeo: undefined,
              reconstructType: undefined,
            });
          }}
        />
      </div>
    </div>
  );
}; // RotateTimeLine组件
export default RoatateTimeLine;
