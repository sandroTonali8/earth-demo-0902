import { Popover } from "@douyinfe/semi-ui";
import { useEffect, useState } from "react";

import { HandleCustomColorsFile, exportCustomColor } from "./fileHandle";

type CustomColorItem = {
  label: string | number | [number, number];
  value: string;
  image?: string;
};

type CustomColorContentProps = {
  value?: CustomColorItem[] | null;
  onChange?: (values: CustomColorItem[]) => void;
  spriteOption?: SpriteOption;
  min?: number;
  max?: number;
};
const CustomColorContent: React.FC<CustomColorContentProps> = ({
  value,
  onChange,
  min,
  max,
  spriteOption,
}) => {
  return <div className="custom-color-content">custom-color-content</div>;
};

export type SpriteOption = {
  url: string;
  params?: Record<string, string>;
};

export type CustomColorProps = {
  columnName: string;
  colors: string[];
  sectionType?: "natural" | "average";
  value?: CustomColorItem[];
  onChange?: (values: CustomColorItem[]) => void;
  style?: React.CSSProperties;
  className?: string;
  spatialQuery: (
    params: API.StatisticParams,
  ) => Promise<API.StatisticResult | null> | undefined;
  spriteOption?: SpriteOption;
};

const CustomColor: React.FC<CustomColorProps> = ({
  columnName,
  colors,
  sectionType,
  value,
  onChange,
  style,
  className,
  spatialQuery,
  spriteOption,
}) => {
  const [customValue, setCustomValue] = useState<CustomColorItem[]>();

  return (
    <Popover
      content={
        <CustomColorContent
          value={value ?? customValue}
          onChange={onChange}
          // min={data?.min}
          // max={data?.max}
          spriteOption={spriteOption}
        />
      }
      trigger="click"
    ></Popover>
  );
};

export default CustomColor;
