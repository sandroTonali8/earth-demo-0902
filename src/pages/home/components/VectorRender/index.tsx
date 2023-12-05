import { debounce, isEqual } from "lodash";
import { useEffect, useState } from "react";

import TitleBefore from "@/components/TitleBefore";
import useT from "@/hooks/use-t";
import { Layer } from "@/typings/layer";
import { cn } from "@/utils/shadcn";

import style from "./index.module.scss";

import RenderForm from "./RenderForm";

import type { GeoJsonLayerItem } from "@/utils/EarthPlugins/plugin-geojson-loader";
import type { ReactNode } from "react";
import type { GeoJSONRenderMethodsProps } from "../DDEEarth/LayerManage/LayerRenderMethod/GeoJsonRenderMethods";
import type { RenderConfigOptionType, RenderConfigType } from "./typing";

export type VectorRenderProps = {
  renderConfig: Record<GeoJsonLayerItem["type"], RenderConfigType[]>;
  clusterRenderOption?: RenderConfigOptionType;
  symbolRenderOption: RenderConfigOptionType;
  otherModes?: ReactNode;
} & GeoJSONRenderMethodsProps;

export default function VectorRender({
  geoType,
  layer,
  onChange,
  renderConfig,
  clusterRenderOption,
  symbolRenderOption,
  initialValues: initValues,
}: VectorRenderProps) {
  const Config: RenderConfigType[] = renderConfig[geoType];
  const t = useT("map.geojson") as any;

  const [initialValues, setInitialValues] = useState(initValues);

  const [mode, setMode] = useState(
    Config?.find((item) => item.key === initValues?.type) ?? Config[0],
  );

  const onValuesChange = debounce((values: any) => {
    onChange?.({
      type: mode.key,
      config: {
        ...layer.renderOptions?.config,
        ...values,
      },
    });
  }, 50);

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
            initialValue={initialValues?.config ?? mode.option.initialValues}
            onChange={onValuesChange}
            layer={layer}
            submitOnInitialChange
            spriteOption={
              mode.key !== "height"
                ? (layer.renderOptions as any)?.sprite
                : undefined
            }
          />
        </div>
        {/* {geoType === "point" &&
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
                  onChange &&
                    !isEqual(val, layer.renderOptions?.symbol) &&
                    onChange({
                      cluster: val,
                    } as any);
                }}
                layer={layer}
              />
            </div>
          )} */}
        {/* {!!layer.summary?.columns?.length && (
          <div className={style["option-item"]}>
            <TitleBefore>{t(symbolRenderOption.label)}</TitleBefore>
            <RenderForm<Record<string, any>>
              config={symbolRenderOption.form}
              initialValue={
                initialValues?.symbol ?? symbolRenderOption.initialValues
              }
              onChange={(val) =>
                onChange &&
                !isEqual(val, layer.renderOptions?.symbol) &&
                onValuesChange({
                  symbol: val,
                })
              }
              layer={layer}
              submitOnInitialChange
            />
          </div>
        )} */}
      </div>
    </div>
  );
}
