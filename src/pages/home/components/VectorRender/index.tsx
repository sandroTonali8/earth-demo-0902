import { isEqual } from "lodash";
import { useEffect, useState } from "react";

import TitleBefore from "@/components/TitleBefore";
import useT from "@/hooks/use-t";
import { Layer } from "@/typings/layer";
import { cn } from "@/utils/shadcn";

import style from "./index.module.scss";

import RenderForm from "./RenderForm";

import type { RenderConfigType } from "../DDEEarth/LayerManage/LayerRenderMethod/GeoJsonRenderMethods/renderConfig/typing";

const VectorRender = (props) => {
  const {
    geoType,
    layer,
    onChange: onValuesChange,
    renderConfig,
    clusterRenderOption,
    symbolRenderOption,
    otherModes,
  } = props;
  const Config: RenderConfigType[] = renderConfig[geoType];
  const t = useT("map.geojson");

  const [initialValues, setInitialValues] = useState(props.initialValues);

  const [mode, setMode] = useState(
    Config?.find((item) => item.key === props.initialValues?.type) ?? Config[0],
  );

  const onChange = (values: any) => {
    if (onValuesChange && !isEqual(values, layer.renderOptions?.config)) {
      onValuesChange({
        type: mode.key,
        config: values,
      });
    }
  };

  return (
    <div className={style["vector-render"]}>
      <div className={style["mode-select"]}>
        {Config.map((item) => {
          const disable = false;
          return (
            <div
              key={item.title}
              className={cn(
                style["render-type-item"],
                disable && style.disable,
              )}
              onClick={() => {
                if (!disable) {
                  setMode(item);
                  setInitialValues(undefined);
                }
              }}
            >
              <div
                className={cn(
                  style["mode-pic"],
                  mode.key === item.key && style.active,
                )}
                style={{
                  backgroundImage: `url(${item.pic})`,
                }}
              />
              <p>{t(item.title)}</p>
            </div>
          );
        })}
      </div>
      <div className={style["render-content"]}>
        <div className={style["option-item"]} key={mode.option.key}>
          <TitleBefore>{t(mode.option.label)}</TitleBefore>
          <RenderForm
            config={mode.option.form}
            initialValue={
              !!layer?.cacheRenderOptions && layer?.cacheRenderOptions[mode.key]
                ? layer?.cacheRenderOptions[mode.key]
                : initialValues?.config ?? mode.option.initialValues
            }
            onChange={onChange}
            layer={layer}
            submitOnInitialChange
            spriteOption={
              mode.key !== "height"
                ? (layer.renderOptions as any)?.sprite
                : undefined
            }
          />
        </div>
        {geoType === "point" &&
          clusterRenderOption &&
          mode.key !== "height" && (
            <div className={style["option-item"]}>
              <TitleBefore>{t(clusterRenderOption.label)}</TitleBefore>
              <RenderForm<Record<string, any>>
                config={clusterRenderOption.form}
                initialValue={
                  (initialValues as any)?.cluster ??
                  clusterRenderOption.initialValues
                }
                onChange={(val) => {
                  onValuesChange &&
                    !isEqual(val, layer.renderOptions?.symbol) &&
                    onValuesChange({
                      cluster: val,
                    } as any);
                }}
                layer={layer}
              />
            </div>
          )}
        {!!layer.columns?.length && (
          <div className={style["option-item"]}>
            <TitleBefore>{t(symbolRenderOption.label)}</TitleBefore>
            <RenderForm<Record<string, any>>
              config={symbolRenderOption.form}
              initialValue={
                initialValues?.symbol ?? symbolRenderOption.initialValues
              }
              onChange={(val) =>
                onValuesChange &&
                !isEqual(val, layer.renderOptions?.symbol) &&
                onValuesChange({
                  symbol: val,
                })
              }
              layer={layer}
              submitOnInitialChange
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default VectorRender;
