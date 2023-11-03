import { LayerHook } from "@/hooks/use-layer";

import styles from "./index.module.scss";

import DragableLayerItems from "./DragableLayerItems";

const LayerManage = () => {
  const { allLayers, moveLayer } = LayerHook.useHook();

  return (
    <div className={styles.layerMangeContainer}>
      <DragableLayerItems
        layers={allLayers}
        onDrop={(startIndex, endIndex) => moveLayer(startIndex, endIndex)}
      />
    </div>
  );
};

export default LayerManage;
