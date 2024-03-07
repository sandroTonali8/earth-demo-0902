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

  const iconStyle = "child-container hidden group-hover:block duration-300";
  const iconHoverStyle =
    "cursor-pointer p-[2px] hover:bg-gray-700 hover:border-3 hover:border-semi-color-text-0 hover:rounded-md";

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
        <div className="flex">
          <div className={styles.dragHandle}>{dragHandle}</div>
          <div
            className="truncate w-36 cursor-pointer"
            title={layerItem.layerName}
            onClick={() => setShowRender((val) => !val)}
          >
            {layerItem.layerName}
          </div>
        </div>
        <div className={styles.icons}>
          {!hideTools?.delete && (
            <div className={cn(iconStyle, iconHoverStyle)}>
              <Icons.DeleteBtn
                onClick={() => {
                  removeLayer(layerItem.id);
                }}
              />
            </div>
          )}
          {!hideTools?.zoom && (
            <div title={t("zoomTo")} className={cn(iconStyle, iconHoverStyle)}>
              <Icons.ZoomToBtn
                onClick={() => {
                  layerItem.layerObj.zoomTo();
                }}
              />
            </div>
          )}
          {!hideTools?.visible && (
            <div
              title={layerItem.show ? t("hide") : t("show")}
              className={cn(iconStyle, iconHoverStyle)}
              onClick={() => {
                onChangeShow(!layerItem.show);
              }}
            >
              {layerItem.show ? <Icons.EyeOpen /> : <Icons.EyeClose />}
            </div>
          )}
          {!hideTools?.render && (
            <div
              title={showRender ? t("collapsePanel") : t("expandPanel")}
              className={cn(iconHoverStyle)}
            >
              <Icons.ExpandBtn
                className={!showRender ? styles.rotateIcon : styles.normalIcon}
                onClick={() => setShowRender((val) => !val)}
              />
            </div>
          )}
        </div>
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
