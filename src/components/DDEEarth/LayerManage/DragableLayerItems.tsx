import { useRef } from "react";

import {
  DragHandle,
  SortableItem,
  SortableListComp,
} from "@/components/SortableList";

import LayerItemControl from "./LayerItemControl";

import type { Layer } from "@/typings/layer";
import type { LayerItemControlProps } from "./LayerItemControl";

type DragableLayerItemsProps = {
  layers: Layer.layerManageItem[];
  openDataTable?: (layerItem: Layer.layerManageItem) => void;
  onDrop: (startIndex: number, endIndex: number) => boolean;
  hideTools?: {
    visible?: boolean;
    render?: boolean;
    zoom?: boolean;
    delete?: boolean;
    detailMsg?: boolean;
  };
  removeLayer: LayerItemControlProps["removeLayer"];
  updateLayer: LayerItemControlProps["updateLayer"];
  renderLayer: LayerItemControlProps["renderLayer"];
};

export default function DragableLayerItems({
  layers,
  onDrop,
  ...props
}: DragableLayerItemsProps) {
  const componentRef = useRef<HTMLDivElement>(null);

  return (
    <div id="dragableContainer" ref={componentRef}>
      <SortableListComp
        onSortEnd={({ oldIndex, newIndex }) => onDrop(oldIndex, newIndex)}
        useDragHandle
        helperContainer={() => {
          return (
            componentRef.current?.querySelector(".semi-spin-children") ||
            document.body
          );
        }}
        size="small"
      >
        {layers.map((item, index) => (
          <SortableItem
            key={item.id}
            index={index}
            node={
              <LayerItemControl
                layerItem={item}
                dragHandle={<DragHandle />}
                {...props}
              />
            }
          />
        ))}
      </SortableListComp>
    </div>
  );
}
