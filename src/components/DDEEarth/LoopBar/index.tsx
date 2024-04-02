import {
  IconBackward,
  IconFastForward,
  IconPause,
  IconPlay,
} from "@douyinfe/semi-icons";
import { Button, Steps, Switch, Toast, Typography } from "@douyinfe/semi-ui";
import clsx from "clsx";
import { useAtom } from "jotai";
import { useEffect, useMemo, useState } from "react";

import { DragablePanel } from "@/components/DragablePanel";
import Icons from "@/components/Icons";
import { albumAtom } from "@/globals/album";
import { useLayer } from "@/hooks/use-layer";
import useT from "@/hooks/use-t";

import styles from "./index.module.scss";

import type { Layer } from "@/typings/layer";

const { Step } = Steps;
const { Text } = Typography;

let layerStack: Layer.Layer[] = [];
let timer: any;
const LoopBar = () => {
  const [album, setAlbum] = useAtom(albumAtom);
  const albumLayers = album.layers ?? [];
  const visiable = useMemo(() => album.layers?.length > 0, [album]);

  const [current, setCurrent] = useState<number>(-1);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(4000);
  const [retain, setRetain] = useState(true);
  const [reverse, setReverse] = useState(false);
  const [timer, setTimer] = useState<NodeJS.Timer>();

  const t = useT("loopBar");

  const { addLayer, removeLayer } = useLayer();

  async function pushLayer(
    newLayer: Layer.Layer | null,
    during: number = speed,
  ) {
    const oldStack = [...layerStack];
    if (newLayer) {
      for (let i = 0; i < layerStack.length; i += 1) {
        // 如果新图层与旧图层重复,跳过
        if (oldStack[i].id !== newLayer?.id) {
          setTimeout(
            () => {
              deleteLayer(oldStack[i].id);
            },
            retain ? during : 0,
          );
        }
      }

      // 将最新添加的图层加载到地球上
      if (await addLayer(newLayer, { showMessage: false, zoom: false })) {
        layerStack.push(newLayer);
      }
    }
  }

  async function deleteLayer(id: string) {
    if (await removeLayer(id, { showMessage: false })) {
      layerStack = layerStack.filter((item) => item.id !== id);
    }
  }

  useEffect(() => {
    layerStack.map((item) => deleteLayer(item.id));
    if (visiable) {
      setPlaying(true);
      setCurrent(0);
    }
  }, [visiable, albumLayers]);

  useEffect(() => {
    const layer = albumLayers[current];
    pushLayer(layer);
  }, [current]);

  const offset = useMemo(() => {
    const { length } = albumLayers;
    if (length > 5) {
      let tempOffset = 0;
      if (current > 2 && current < length - 2) {
        tempOffset = (current - 2) * -140;
      }
      if (current >= length - 2) {
        tempOffset = (length - 5) * -140;
      }
      return tempOffset;
    }
    return 0;
  }, [current, albumLayers]);

  useEffect(() => {
    if (timer) {
      clearInterval(timer);
    }
    if (playing) {
      const { length } = albumLayers;
      const newid = (length + (reverse ? current - 1 : current + 1)) % length;
      setTimer(
        setInterval(() => {
          if (playing) {
            setCurrent(newid);
          }
        }, speed),
      );
    }
    return () => {
      if (timer) {
        clearInterval(timer);
      }
    };
  }, [albumLayers, current, playing, speed, reverse]);

  const slowDown = () => {
    if (speed < 9000) {
      const during = speed + 1000;
      setSpeed(during);
    } else {
      Toast.destroyAll();
      Toast.warning("已达到最小速度");
    }
  };

  const speedUp = () => {
    if (speed > 1000) {
      const during = speed - 1000;
      setSpeed(during);
    } else {
      Toast.destroyAll();
      Toast.warning("已达到最大速度");
    }
  };

  return (
    // 轮播条
    <DragablePanel
      visible={visiable}
      className={clsx(
        styles.dragableLoopbar,
        "semi-always-dark bg-[#1C2C35]/90",
      )}
      bounds={{ bottom: 20 }}
    >
      <div className={`${styles.loopBar}`}>
        <div style={{ marginLeft: offset }} className="px-2">
          <Steps
            type="basic"
            size="small"
            className={styles.mySteps}
            current={current}
            onChange={(val) => setCurrent(val)}
          >
            {albumLayers.map((item) => {
              return <Step description={item.layerName} key={item.layerName} />;
            })}
          </Steps>
        </div>

        <div className={styles.controlBar}>
          <div className={styles.configBtns}>
            <div className="gap-1.5">
              <Switch
                style={{ background: retain ? "#F05A28" : "#5F6B70" }}
                checked={retain}
                onChange={setRetain}
                size="small"
              />
              <Text style={{ marginRight: 10 }}>{t("DelayedDeletion")} </Text>
            </div>
            <div className="ml-3 gap-1.5">
              <Switch
                style={{ background: reverse ? "#F05A28" : "#5F6B70" }}
                checked={reverse}
                onChange={setReverse}
                size="small"
              />
              <Text style={{ marginRight: 10 }}>{t("ReversePlayback")} </Text>
            </div>
            <Text
              className={styles.timetip}
              title={t("current_speed") + ` ${speed / 1000} ` + t("second")}
            >
              {speed / 1000}&apos;&apos;
            </Text>
          </div>

          <div className="h-[1.875rem] flex gap-2.5 ml-14">
            {/* <Button
              size="large"
              title={t("moderate")}
              type="primary"
              icon={<IconBackward />}
              onClick={() => slowDown()}
            /> */}
            <Icons.Backward
              className="cursor-pointer"
              onClick={() => slowDown()}
            />
            {/* <Button
              size="large"
              title={playing ? t("suspend") : t("play")}
              type="primary"
              onClick={() => setPlaying((origin) => !origin)}
              icon={playing ? <IconPause /> : <IconPlay />}
            /> */}
            <div
              className="bg-[#F05A28] cursor-pointer text-white h-[30px] w-[30px] rounded-[15px] flex justify-center items-center"
              onClick={() => setPlaying((origin) => !origin)}
            >
              {playing ? <IconPause /> : <IconPlay />}
            </div>

            <Icons.FastForward
              className="cursor-pointer"
              onClick={() => speedUp()}
            />
            {/* <Button
              size="large"
              title={t("accelerate")}
              type="primary"
              icon={<IconFastForward />}
              onClick={() => speedUp()}
            /> */}
          </div>
        </div>

        <Text
          className={styles.showCloseButton}
          title={t("exit")}
          onClick={() =>
            setAlbum({
              id: "",
              layers: [],
            })
          }
        >
          <Icons.Close />
        </Text>
      </div>
    </DragablePanel>
  );
};

export default LoopBar;
