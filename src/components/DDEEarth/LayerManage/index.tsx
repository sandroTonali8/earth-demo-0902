import clsx from "clsx";

import { useLayer } from "@/hooks/use-layer";

import styles from "./index.module.scss";

import DragableLayerItems from "./DragableLayerItems";

import type { Layer } from "@/typings/layer";
import type { LayerItemControlProps } from "./LayerItemControl";

export interface LayerMangeProps {
  className?: string;
  layers: Layer.layerManageItem[];
  moveLayer: (sourceIndex: number, targetIndex: number) => boolean;
  removeLayer: LayerItemControlProps["removeLayer"];
  updateLayer: LayerItemControlProps["updateLayer"];
  renderLayer: LayerItemControlProps["renderLayer"];
}

const LayerManage = ({
  className,
  layers,
  moveLayer,
  ...props
}: LayerMangeProps) => {
  return (
    <div
      className={clsx(styles.layerMangeContainer, className)}
      theme-mode="dark"
    >
      <DragableLayerItems
        layers={layers}
        onDrop={(startIndex, endIndex) => moveLayer(startIndex, endIndex)}
        {...props}
      />
    </div>
  );
};

export default LayerManage;
