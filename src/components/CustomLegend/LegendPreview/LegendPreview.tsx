import classNames from "classnames";
import React, { useEffect, useRef, useState } from "react";

import { FormItem } from "@/components/FormComponents";

import { PointLegendOptions } from "../LegendEdit/EditConfig";
import LegendItemPreview from "./LegendItemPreview";

import "./LegendPreview.module.scss";

import { Button, Input, Tooltip } from "@douyinfe/semi-ui";

import SortableList from "@/components/SortableList";
import useT from "@/hooks/use-t";
import useMergedState from "@/hooks/useMergedState";

import type { Layer } from "@/typings/layer";

interface LegendPreviewProps {
  value?: Layer.LayerLegend;
  onChange?: (value: Layer.LayerLegend | undefined) => void;
  defaultValue?: Layer.LayerLegend;
  onSelected?: (value: Layer.CustomLegendItem, index: number) => void;
}

const LegendPreview: React.FC<LegendPreviewProps> = (props) => {
  const t = useT();
  const { value, onChange, defaultValue, onSelected } = props;

  const [innerValue, setInnerValue] = useMergedState(defaultValue, {
    value,
    onChange,
  });
  const [selectedItem, setSelectedItem] = useState<number>(-1);
  const componentRef = useRef<HTMLDivElement>(null);

  const onSeelctedItemChange = (index: number) => {
    setSelectedItem(index);
    if (onSelected) onSelected(innerValue?.[index], index);
  };

  useEffect(() => {
    onSeelctedItemChange(0);
  }, []);

  const onDrop = (oldIndex: number, newIndex: number) => {
    const newValue = [...(innerValue?.legends ?? [])];
    const item = newValue.splice(oldIndex, 1);
    newValue.splice(newIndex, 0, item[0]);
    onSeelctedItemChange(newIndex);
    setInnerValue({
      name: "",
      tip: "",
      ...innerValue,
      legends: newValue,
    });
  };

  const deleteOneLegendItem = (index: number) => {
    const newValue = [...(innerValue?.legends ?? [])];
    newValue.splice(index, 1);
    setInnerValue({
      name: "",
      tip: "",
      ...innerValue,
      legends: newValue,
    });
    if (index <= selectedItem) onSeelctedItemChange(selectedItem - 1);
  };

  const addOneLegendItem = () => {
    const newLegend = [...(innerValue?.legends ?? [])];
    const defaultLegend: Layer.CustomLegendItem = newLegend[
      newLegend.length - 1
    ] ?? {
      type: "point",
      desc: "",
      paint: PointLegendOptions.initialValues,
    };
    newLegend.push(defaultLegend);
    setInnerValue({
      name: "",
      tip: "",
      ...innerValue,
      legends: newLegend,
    });
    onSeelctedItemChange(newLegend.length - 1);
  };

  const FormWrapper = {
    col: {
      label: 4,
      input: 18,
    },
    formItemStyle: {
      formItem: {
        margin: "10px 0",
      },
      input: {
        margin: 0,
      },
    },
  };

  return (
    <div className="legend-preview">
      {["name", "tip"].map((item) => (
        <FormItem key={item} label={t(`map.legend.${item}`)} {...FormWrapper}>
          <Input
            value={innerValue?.[item]}
            onChange={(e) =>
              setInnerValue({
                name: "",
                legends: [],
                ...innerValue,
                [item]: e.target.value,
              })
            }
          />
        </FormItem>
      ))}

      <FormItem label={t("map.legend.cover")}>
        <Switch
          onChange={(cover) =>
            setInnerValue({
              name: "",
              legends: [],
              ...innerValue,
              cover,
            })
          }
        />
      </FormItem>

      <div className="legends" ref={componentRef}>
        {/* @ts-ignore */}
        <SortableList
          onSortEnd={({ oldIndex, newIndex }) => onDrop(oldIndex, newIndex)}
          useDragHandle
          helperContainer={() => {
            return (
              componentRef.current?.querySelector(".ant-spin-container") ||
              document.body
            );
          }}
          size="small"
          itemLayout="horizontal"
        >
          {innerValue?.legends?.map((legend, index) => {
            return (
              // @ts-ignore
              <SortableItem
                key={legend.desc + index.toString()}
                index={index}
                node={
                  <div
                    className={classNames("legend-item-control", {
                      selected: index === selectedItem,
                    })}
                  >
                    {/* @ts-ignore */}
                    <div className="drag-handle">{DragHandle}</div>
                    <div
                      className="legend-preview-item"
                      onClick={() => onSeelctedItemChange(index)}
                    >
                      <LegendItemPreview
                        key={legend.desc + index.toString()}
                        legend={legend}
                      />
                    </div>
                    <div className="delete-btn">
                      <Tooltip
                        mouseLeaveDelay={0}
                        title={"map.pbf.custom.deleteOne"}
                      >
                        <Button
                          icon={<DeleteOutlined />}
                          size="small"
                          type="link"
                          onClick={() => deleteOneLegendItem(index)}
                        />
                      </Tooltip>
                    </div>
                  </div>
                }
              />
            );
          })}
        </SortableList>
      </div>

      <div className="add-btn">
        <Button size="small" onClick={() => addOneLegendItem()}>
          {"map.pbf.custom.addOne"}
          <PlusOutlined />
        </Button>
      </div>
    </div>
  );
};

export default LegendPreview;
