import {
  IconChevronDownStroked,
  IconCrossStroked,
  IconEyeClosedSolid,
  IconEyeOpened,
  IconSendStroked,
} from "@douyinfe/semi-icons";
import { Typography } from "@douyinfe/semi-ui";
import classNames from "classnames";
import { useRef, useState } from "react";

import Icons from "@/components/Icons";
import Tooltip from "@/components/Tooltip";
import useT from "@/hooks/use-t";
import { cn } from "@/utils/shadcn";

import styles from "./index.module.scss";

import LayerRenderMethod from "./LayerRenderMethod";

import type { PropOptions } from "@/hooks/use-layer";
import type { Layer } from "@/typings/layer";

const { Text } = Typography;

export interface LayerItemTools {
  attributeTable?: boolean;
  spatialQuery?: boolean;
  detailMsg?: boolean;
  tiffQuery?: boolean;
}
export interface LayerItemControlProps {
  layerItem: Layer.layerManageItem;
  dragHandle?: React.ReactNode;
  moreTool?: LayerItemTools;
  hideTools?: {
    visible?: boolean;
    render?: boolean;
    zoom?: boolean;
    delete?: boolean;
  };
  removeLayer: (
    id: string,
    options?: PropOptions | undefined,
  ) => Promise<boolean>;
  updateLayer: (newLayer: Layer.layerManageItem) => void;
  renderLayer: (id: string, options: any) => Promise<boolean>;
}

/**
 * 图层控制
 */
export default function LayerItemControl({
  layerItem,
  dragHandle,
  hideTools,
  removeLayer,
  updateLayer,
  renderLayer,
}: LayerItemControlProps) {
  const [showRender, setShowRender] = useState(false);

  const t = useT("control");
  const ref = useRef(null);

  const iconStyle =
    "cursor-pointer p-[2px] hover:bg-gray-700 hover:border-3 hover:border-semi-color-text-0 hover:rounded-md child-container hidden group-hover:block duration-300";

  const onChangeShow = (val: boolean) => {
    const newLayer = { ...layerItem, show: val };
    if (updateLayer) {
      updateLayer(newLayer);
    }
    layerItem.layerObj.show = val;
  };

  return (
    <div
      ref={ref}
      className={classNames(styles.layerItemControl, "bg-tools-background")}
    >
      <div className={cn(styles.header, "group")}>
        <div className={styles.dragHandle}>{dragHandle}</div>
        {!hideTools?.visible && (
          <Text
            style={!layerItem.show ? { color: "#222" } : undefined}
            className={styles.switchShow}
            title={layerItem.show ? t("hide") : t("show")}
            icon={layerItem.show ? <IconEyeOpened /> : <IconEyeClosedSolid />}
            onClick={() => {
              onChangeShow(!layerItem.show);
            }}
          />
        )}
        <Text
          className={styles.layerName}
          title={layerItem.layerName}
          onClick={() => setShowRender((val) => !val)}
        >
          {layerItem.layerName}
        </Text>
        <span className={styles.icons}>
          {!hideTools?.render && (
            <Tooltip
              content={showRender ? t("collapsePanel") : t("expandPanel")}
            >
              <Text
                className={
                  showRender ? `${styles.activeIcon} ${styles.rotateIcon}` : ""
                }
                onClick={() => setShowRender((oldval) => !oldval)}
                icon={<IconChevronDownStroked />}
              />
            </Tooltip>
          )}
          {!hideTools?.zoom && (
            <Tooltip content={t("zoomTo")}>
              <IconSendStroked
                className={cn(iconStyle)}
                onClick={() => {
                  layerItem.layerObj.zoomTo();
                }}
              />
            </Tooltip>
          )}
          {!hideTools?.delete && (
            <div className={cn(iconStyle)}>
              <Icons.DeleteBtn
                onClick={() => {
                  removeLayer(layerItem.id);
                }}
              />
            </div>
          )}
        </span>
      </div>

      <div
        className={classNames(styles.legendContainer, {
          [styles.open]: showRender,
        })}
      >
        <LayerRenderMethod layerItem={layerItem} renderLayer={renderLayer} />
      </div>
    </div>
  );
}
