import clsx from "clsx";

import { useLayer } from "@/hooks/use-layer";

import styles from "./index.module.scss";

import DragableLayerItems from "./DragableLayerItems";

const LayerManage = ({ className }: { className?: string }) => {
  const { allLayers, moveLayer } = useLayer();

  return (
    <div className={clsx(styles.layerMangeContainer, className)}>
      <DragableLayerItems
        layers={allLayers}
        onDrop={(startIndex, endIndex) => moveLayer(startIndex, endIndex)}
      />
    </div>
  );
};

export default LayerManage;
