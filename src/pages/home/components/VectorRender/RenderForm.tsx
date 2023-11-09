import { cloneDeep } from "lodash";
import { useCallback, useEffect } from "react";

import useMergedState from "@/hooks/useMergedState";
import { geojsonStatisticQuery } from "@/services/dataCentral";

import type { RenderConfigFormType } from "../DDEEarth/LayerManage/LayerRenderMethod/GeoJsonRenderMethods/renderConfig/typing";
import type { SpriteOption } from "./CustomColor";

type RenderformProps<T = any> = {
  config: RenderConfigFormType<T>[];
  layer?: any;
  value?: T;
  initialValue?: Partial<T>;
  /** 初始值更新时是否调用onChange */
  submitOnInitialChange?: boolean;
  onChange?: (values: T) => void;
  spriteOption?: SpriteOption;
};

const GetRenderFormItem = (itemData) => {
  return <div>GetRenderFormItem</div>;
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
    (item) => {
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
    <div>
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
            value={values?.[item.key]}
            onChange={(
              val: any | undefined,
              otherValues: Record<string, any> = {},
            ) => {
              let bool = true;
              const newValues = {
                ...values,
                ...otherValues,
              };
              if (val !== undefined && val !== null) newValues[item.key] = val;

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
            columns={layer?.columns}
            spatialQuery={getSpatialQueryFunc}
            {...item}
            key={item.key.toString()}
            spriteOption={spriteOption}
          />
        );
      })}
    </div>
  );
};

export default RenderForm;
