import { Earth } from "@/utils/dde-earth";

import { LayerSwitcher } from "./LayerSwitcher";

import type { LayerItem } from "@/utils/dde-earth";

declare module "@/utils/dde-earth" {
  interface Earth {
    moveLayer: (
      targetLayer: LayerItem,
      sourceLayer: LayerItem,
    ) => boolean | undefined;
  }

  namespace Earth {
    interface Events {
      "layer:move": [
        info: {
          targetLayer: LayerItem;
          sourceLayer: LayerItem;
          targetIndex: number;
          sourceIndex: number;
          layerList: LayerItem[];
        },
      ];
    }
  }
}

Earth.prototype.moveLayer = function (
  sourceLayer: LayerItem,
  targetLayer: LayerItem,
): boolean {
  const layerSwitcher = this.getPlugin<LayerSwitcher>(LayerSwitcher);
  if (!layerSwitcher) return false;
  return layerSwitcher.moveLayer(sourceLayer, targetLayer);
};
