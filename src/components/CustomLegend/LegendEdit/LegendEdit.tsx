import { useState } from "react";

import LegendPreview from "../LegendPreview";

import "./LegendEdit.module.scss";

import { Modal, Tabs } from "@douyinfe/semi-ui";

import useT from "@/hooks/use-t";
import useMergedState from "@/hooks/useMergedState";

import LegendItemEdit from "./LegendItemEdit";

import type { Layer } from "@/typings/layer";

interface LegendEditProps {
  layer: Layer.LayerItem;
  value?: Layer.LayerLegend;
  onChange?: (value: Layer.LayerLegend | undefined) => void;
  defaultValue?: Layer.LayerLegend;
  visible?: boolean;
  onOk?: (val: Layer.LayerLegend | undefined) => void;
  onCancel?: (e: React.MouseEvent<HTMLElement, MouseEvent>) => void;
}

const LegendEdit: React.FC<LegendEditProps> = (props) => {
  // const t = useT();
  // const { layer, value, onChange, defaultValue, visible, onOk, onCancel } =
  //   props;

  // const [innerValue, setInnerValue] = useMergedState(defaultValue, {
  //   value,
  //   onChange,
  // });
  // const [selectedIndex, setSelectedIndex] = useState<number>(-1);
  // const [confirmLoading, setConfirmLoading] = useState(false);

  // const onChangeLegendItem = (
  //   legend: Layer.CustomLegendItem,
  //   index: number,
  // ) => {
  //   if (!innerValue) return;
  //   const newLegend = [...innerValue?.legends];
  //   newLegend[index] = legend;
  //   setInnerValue({
  //     ...innerValue,
  //     legends: newLegend,
  //   });
  // };

  // const parseJson = (json: string) => {
  //   try {
  //     return JSON.parse(json);
  //   } catch (e) {
  //     return undefined;
  //   }
  // };

  const handleOk = () => {
    // if (!innerValue || confirmLoading) return;
    // const uid = layer.atomData?.uid;
    // const owner = layer.atomData?.userId;
    // const userId = initialState?.currentUser?.id;
    // console.log(owner, userId);
    // setConfirmLoading(true);
    // if (!uid || userId !== owner) {
    //   setConfirmLoading(false);
    //   if (onOk) onOk(innerValue);
    // } else
    // updateAtomCustomLegend(uid, innerValue)
    //   .then((res) => {
    //     if (res) {
    //       message.success(t("map.legend.update.success"));
    //       setConfirmLoading(false);
    //       if (onOk) onOk(innerValue);
    //     }
    //   })
    //   .catch(() => {
    //     message.error(t("map.legend.update.failed"));
    //     setConfirmLoading(false);
    //   });
  };

  return (
    <>ddd</>
    // <Modal
    //   title={<strong>{"map.legend.custom"}</strong>}
    //   visible={visible}
    //   onOk={handleOk}
    //   onCancel={(e) => {
    //     if (onCancel) onCancel(e);
    //   }}
    //   confirmLoading={confirmLoading}
    //   width={800}
    // >
    //   <div className="legend-edit-container">
    //     <div className="legend-edit-left-content">
    //       <LegendPreview
    //         value={innerValue}
    //         onChange={setInnerValue}
    //         onSelected={(legend, index) => setSelectedIndex(index)}
    //       />
    //     </div>

    //     <Tabs className="legend-edit-right-content" />
    //   </div>
    // </Modal>
  );
};

export default LegendEdit;
