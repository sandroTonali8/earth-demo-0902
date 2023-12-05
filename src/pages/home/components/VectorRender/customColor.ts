type CustomColorItem = {
  label: string | number | [number, number];
  value: string;
  image?: string;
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
