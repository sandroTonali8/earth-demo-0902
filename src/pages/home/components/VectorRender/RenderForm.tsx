import { Radio, RadioGroup, Slider } from "@douyinfe/semi-ui";
import { cloneDeep } from "lodash";
import { useCallback, useEffect } from "react";

import MultiColorInput from "@/components/ColorBarInput";
import {
  FormItem,
  ImageSelect,
  NumberInput,
  SelectInput,
  SingleColorInput,
} from "@/components/FormComponents";
import useT from "@/hooks/use-t";
import useMergedState from "@/hooks/useMergedState";
import { geojsonStatisticQuery } from "@/services/dataCentral";
import { cn } from "@/utils/shadcn";

import styles from "./index.module.scss";

import CustomColor from "./CustomColor";

import type { GeoJsonLayerItem } from "@/utils/EarthPlugins/plugin-geojson-loader";
import type { CustomColorProps, SpriteOption } from "./CustomColor";
import type { RenderConfigFormType } from "./typing";

type RenderformProps<T = any> = {
  config: RenderConfigFormType<T>[];
  layer?: GeoJsonLayerItem;
  value?: T;
  initialValue?: Partial<T>;
  /** 初始值更新时是否调用onChange */
  submitOnInitialChange?: boolean;
  onChange?: (values: T) => void;
  spriteOption?: SpriteOption;
};

type GetRenderFormItemProps = {
  columns?: {
    column_name: string;
    data_type: "string" | "number" | "boolean";
  }[];
  values?: any;
  value?: any;
  onChange?: any;
  spatialQuery?: CustomColorProps["spatialQuery"];
  spriteOption?: SpriteOption;
} & RenderConfigFormType;

const GetRenderFormItem: React.FC<GetRenderFormItemProps> = (props) => {
  const {
    columns,
    type,
    options,
    value,
    values,
    onChange,
    spatialQuery,
    spriteOption,
  } = props;

  const t = useT("map.geojson") as any;
  switch (type) {
    case "radio":
      return options ? (
        <FormItem label={t(props.label)}>
          {options[0].label === undefined ? (
            <RadioGroup
              value={value}
              onChange={(e) => onChange(e.target.value)}
              options={options}
            />
          ) : (
            <RadioGroup
              value={value}
              onChange={(e) => onChange(e.target.value)}
            >
              {options.map((option: any) => (
                <Radio value={option.value} key={option.value}>
                  {t(option.label)}
                </Radio>
              ))}
            </RadioGroup>
          )}
        </FormItem>
      ) : null;
    case "color":
      return (
        <SingleColorInput
          label={t(props.label)}
          mode={props.mode}
          value={value}
          onChange={onChange}
        />
      );
    case "colorBar":
      return (
        <div style={{ position: "relative" }}>
          <MultiColorInput
            initialValue={value}
            onChange={(val) => onChange(val, { custom: undefined })}
            opacityControl={false}
            numberControl={props.colorNums === undefined}
            number={props.colorNums ? values[props.colorNums] : value?.length}
            locales={{
              numberControl: t("component-colorBar-number"),
              opacityControl: t("component-colorBar-opacity"),
              reverse: t("component-colorBar-reverse"),
              refresh: t("component-colorBar-refresh"),
            }}
          />
          {/* {props.custom && spatialQuery ? (
            <CustomColor
              columnName={values[props.custom[0]]}
              sectionType={
                props.custom[1] ? values[props.custom[1]] : undefined
              }
              colors={value}
              value={values.custom}
              onChange={(val) => onChange(undefined, { custom: val })}
              className={cn(
                styles["custom-color"],
                values.custom && styles["active"],
              )}
              spatialQuery={spatialQuery}
              spriteOption={spriteOption}
            />
          ) : null} */}
        </div>
      );
    case "number":
      return !!props.step && props.range ? (
        <NumberInput
          value={value}
          span={{
            label: 6,
            slider: 11,
            number: 6,
          }}
          item={{
            label: t(props.label),
            step: props.step,
            min: props.range[0],
            max: props.range[1],
          }}
          onChange={onChange}
        />
      ) : null;
    case "numberRange":
      return !!props.step && props.range ? (
        <FormItem label={t(props.label)}>
          <Slider
            range
            included
            value={value}
            onChange={onChange}
            min={props.range[0]}
            max={props.range[1]}
          />
        </FormItem>
      ) : null;
    case "fieldSelect":
      return columns ? (
        <SelectInput
          item={{
            label: t(props.label),
            options: [
              {
                label: "none",
                value: "",
              },
              ...columns.map((item) => ({
                label: item.column_name,
                value: item.column_name,
              })),
            ],
          }}
          value={value ?? ""}
          onChange={onChange}
        />
      ) : null;
    case "fieldSelectNumber":
      return columns ? (
        <SelectInput
          item={{
            label: t(props.label),
            options: [
              {
                label: "none",
                value: "",
              },
              ...columns
                .filter((col) => col.data_type === "number")
                .map((item) => ({
                  label: item.column_name,
                  value: item.column_name,
                })),
            ],
          }}
          value={value ?? ""}
          onChange={onChange}
        />
      ) : null;
    case "imageSelect":
      return spriteOption ? (
        <FormItem label={t(props.label)}>
          <ImageSelect
            sprite={spriteOption}
            value={value}
            onChange={onChange}
          />
        </FormItem>
      ) : null;
    case "select":
      return options ? (
        <SelectInput
          item={{
            label: t(props.label),
            options: options.map((item) => ({
              label: item.label ? t(item.label) : item,
              value: item.value ?? item,
            })),
          }}
          value={value}
          onChange={onChange}
        />
      ) : null;
    default:
      return null;
  }
};

const RenderForm = <T,>(props: RenderformProps<T>) => {
  const {
    config,
    layer,
    value,
    initialValue,
    submitOnInitialChange,
    onChange,
    spriteOption,
  } = props;
  const [values, setValues] = useMergedState<any>(initialValue, { value });

  const handleValueChange = (val: any, ifSubmit = false) => {
    setValues(val);
    if (onChange && ifSubmit) onChange(val);
  };

  useEffect(() => {
    handleValueChange(initialValue, submitOnInitialChange);
  }, [initialValue]);

  const RenderFormItem = useCallback(
    (item: GetRenderFormItemProps) => {
      return <GetRenderFormItem {...item} />;
    },
    [config],
  );

  const getSpatialQueryFunc = useCallback(
    (params: API.StatisticParams) => {
      if (!layer) return undefined;
      if (layer?.method === "geojson" || layer?.method === "primitive") {
        if (!layer.summary?.data) return undefined;
        return geojsonStatisticQuery(layer.summary.data, params);
      }
      return undefined;
    },
    [layer],
  );

  return (
    <div className="flex flex-col gap-2">
      {config.map((item) => {
        const { relation } = item;
        if (relation) {
          if (!values) return null;
          if (typeof relation === "function") {
            if (!relation(values)) return null;
          } else {
            const [key, relate] = relation;
            const relations = Array.isArray(relate) ? relate : [relate];
            if (!relations.includes(values[key])) return null;
          }
        }
        return (
          <RenderFormItem
            values={values}
            value={values?.[item.field]}
            onChange={(
              val: any | undefined,
              otherValues: Record<string, any> = {},
            ) => {
              let bool = true;
              const newValues = {
                ...values,
                ...otherValues,
              };
              if (val !== undefined && val !== null)
                newValues[item.field] = val;

              const { delayChange } = item;
              if (delayChange) {
                if (typeof delayChange === "function") {
                  if (delayChange(newValues)) {
                    bool = false;
                  }
                } else {
                  if (newValues[delayChange[0]] === delayChange[1]) {
                    bool = false;
                  }
                }
              }
              handleValueChange(cloneDeep(newValues), bool);
            }}
            columns={layer?.summary?.columns}
            spatialQuery={getSpatialQueryFunc}
            {...item}
            field={item.field.toString() as any}
            spriteOption={spriteOption}
          />
        );
      })}
    </div>
  );
};

export default RenderForm;
