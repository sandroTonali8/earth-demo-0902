// import { Input, Select } from "antd";

// import { FormItem } from "@/components/FormComponents";
// import useT from "@/components/Hooks/use-t";
// import useMergedState from "@/components/Hooks/useMergedState";
// import TitleBefore from "@/components/TitleBefore";

// import { CustomStyleForm } from "../../COGCustomStyle";
// import RenderForm from "../../VectorRender/RenderForm";
// import EditConfig from "./EditConfig";

// import "./LegendEdit.module.scss";

// import type { Layer } from "@/pages/mapView/layer";

type LegendItemEditProps = {
  // value?: Layer.CustomLegendItem;
  // defaultValue?: Layer.CustomLegendItem;
  // onChange?: (value: Layer.CustomLegendItem) => void;
};

const LegendItemEdit: React.FC<LegendItemEditProps> = (props) => {
  // const t = useT();
  // const { value, defaultValue, onChange } = props;
  // const [innerValue, setInnerValue] = useMergedState(defaultValue, { value });

  // if (!innerValue) return null;

  // const { type, desc } = innerValue;

  // const updateValue = (val: Layer.CustomLegendItem) => {
  //   setInnerValue(val);
  //   if (onChange) onChange(val);
  // };

  // const changeLegendType = (val: Layer.CustomLegendItem["type"]) => {
  //   if (val === "colorBar") {
  //     const colorBarValue: Layer.ColorBarLegend = {
  //       type: "colorBar",
  //       paint: {
  //         type: "continuous",
  //         colors: ["#033de7", "#0067fc", "#01a4cd", "#04f08b", "#05f94c"].map(
  //           (color, index) => [index / 4, color],
  //         ),
  //         min: 0,
  //         max: 1,
  //       },
  //       desc: {
  //         min: "",
  //         max: "",
  //       },
  //     };
  //     updateValue(colorBarValue);
  //     return;
  //   }

  //   const otherLegend: Exclude<Layer.CustomLegendItem, Layer.ColorBarLegend> = {
  //     type: val,
  //     paint: EditConfig[val]?.initialValues as any,
  //     desc: "",
  //   };
  //   updateValue(otherLegend);
  // };

  // return (
  //   <div className="legend-item-edit">
  //     <div className="legend-option-item">
  //       <TitleBefore>{t("map.legend.type")}</TitleBefore>
  //       <FormItem label={t("map.legend.legendType")}>
  //         <Select
  //           options={["point", "line", "polygon", "colorBar"].map((item) => ({
  //             label: t(`map.legend.${item}`),
  //             value: item,
  //           }))}
  //           value={innerValue?.type}
  //           onChange={changeLegendType}
  //           style={{ width: "150px" }}
  //         />
  //       </FormItem>
  //     </div>

  //     <div className="legend-option-item">
  //       <TitleBefore>{t("map.legend.style")}</TitleBefore>
  //       {type === "colorBar" ? (
  //         <CustomStyleForm
  //           onValuesChange={(val, values) =>
  //             updateValue({
  //               ...innerValue,
  //               paint: {
  //                 ...innerValue.paint,
  //                 type: values.type,
  //                 colors: values.colors.map((item) => [
  //                   item.stop,
  //                   item.color,
  //                   item.desc,
  //                 ]),
  //               },
  //             })
  //           }
  //           range={{
  //             min: innerValue.paint.min,
  //             max: innerValue.paint.max,
  //           }}
  //           value={{
  //             type: innerValue.paint.type,
  //             colors: innerValue.paint.colors.map((item) => ({
  //               stop: item[0],
  //               color: item[1],
  //               desc: item[2],
  //             })),
  //           }}
  //           addDesc
  //         />
  //       ) : (
  //         <RenderForm<Layer.CustomLegendItem["paint"]>
  //           config={EditConfig[innerValue.type].form as any}
  //           initialValue={innerValue.paint}
  //           onChange={(val) =>
  //             updateValue({
  //               ...innerValue,
  //               paint: val as any,
  //             })
  //           }
  //         />
  //       )}
  //     </div>

  //     {type !== "colorBar" && (
  //       <div className="legend-option-item">
  //         <TitleBefore>{t("map.legend.desc")}</TitleBefore>
  //         <FormItem label={t(`map.legend.desc`)}>
  //           <Input
  //             value={desc}
  //             onChange={(e) =>
  //               updateValue({
  //                 ...innerValue,
  //                 desc: e.target.value,
  //               })
  //             }
  //           />
  //         </FormItem>
  //       </div>
  //     )}
  //   </div>
  // );
  return <>LegendItemEdit</>;
};

export default LegendItemEdit;
