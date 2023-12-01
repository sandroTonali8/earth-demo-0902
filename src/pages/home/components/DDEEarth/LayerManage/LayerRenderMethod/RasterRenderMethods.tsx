import { Form } from "@douyinfe/semi-ui";
import { withField } from "@douyinfe/semi-ui/lib/es/form";
import { useEffect, useRef } from "react";

import { NumberInputItem } from "@/components/FormComponents";
import useT from "@/hooks/use-t";

import type { Layer } from "@/typings/layer";
import type { FormApi } from "@douyinfe/semi-ui/lib/es/form";

interface RasterRenderMethodsProps {
  value?: Layer.RasterOptions;
  onChange?: (
    options: Layer.RasterOptions,
    changedValues: Layer.RasterOptions,
  ) => void;
}

const RasterRenderMethods = ({ value, onChange }: RasterRenderMethodsProps) => {
  const t = useT("rasterRenderMethods");

  const formItems = [
    {
      label: t("alpha"),
      field: "alpha",
      min: 0,
      max: 1,
      step: 0.01,
    },
    {
      label: t("brightness"),
      field: "brightness",
      min: 0,
      max: 3,
      step: 0.01,
    },
    {
      label: t("hue"),
      field: "hue",
      min: 0,
      max: 3,
      step: 0.01,
    },
    {
      label: t("contrast"),
      field: "contrast",
      min: 0,
      max: 3,
      step: 0.01,
    },
    {
      label: t("gamma"),
      field: "gamma",
      min: 0.01,
      max: 3,
      step: 0.01,
    },
    {
      label: t("saturation"),
      field: "saturation",
      min: 0,
      max: 3,
      step: 0.01,
    },
  ];

  return (
    <Form<Layer.RasterOptions> initValues={value} onValueChange={onChange}>
      {formItems.map((item) => (
        <NumberInputItem
          field={item.field}
          item={item}
          key={item.label}
          noLabel
        />
      ))}
    </Form>
  );
};

export default RasterRenderMethods;

export const RasterRenderFormItem = withField(
  (props: RasterRenderMethodsProps) => {
    const { validateStatus, ...rest } = props as any;
    return <RasterRenderMethods {...rest} />;
  },
);
