import {
  Col,
  Divider,
  Form,
  InputNumber,
  Radio,
  RadioGroup,
  Row,
  Select,
  Slider,
  Switch,
  TextArea,
  withField,
} from "@douyinfe/semi-ui";
import { debounce } from "lodash";
import { useEffect, useMemo, useState } from "react";
import React from "react";

import { MultiColorInputItem } from "@/components/ColorBarInput";
import { FormItem } from "@/components/FormComponents";
import useT from "@/hooks/use-t";
import { cn } from "@/utils/shadcn";

import styles from "./TIFFRenderMethods.module.scss";

import type {
  MultiBandRenderOptions,
  SingleBandRenderOptions,
  TIFFImageryProviderRenderOptions,
} from "tiff-imagery-provider";

type TIFFRenderMethodsProps = {
  imageryProvider?: any;
  onChange?: (values?: TIFFImageryProviderRenderOptions) => void;
  value?: TIFFImageryProviderRenderOptions;
  range?: {
    min: number;
    max: number;
  };
};

const TIFFRenderMethods: React.FC<TIFFRenderMethodsProps> = ({
  value,
  onChange,
  imageryProvider,
}) => {
  const t = useT("map.tiff");
  const [mode, setMode] = useState<"default" | "single">("default");
  const [single, setSingle] = useState<
    SingleBandRenderOptions & { ribbonType: string; noData: number }
  >({
    band: 1,
    colors: [],
    ribbonType: "default",
    type: "continuous",
    displayRange: [
      imageryProvider?.bands[1]?.min ?? 0,
      imageryProvider?.bands[1]?.max ?? 255,
    ],
    noData: imageryProvider?.noData,
    ...value?.single,
  });

  const currentBand = useMemo(() => {
    return imageryProvider?.bands[single?.band ?? 1];
  }, [imageryProvider, single]);

  const [displayRange, setDisplayRange] = useState<[number, number]>([
    currentBand.min,
    currentBand.max,
  ]);

  const defaultStyle = useMemo(() => value, []);

  useEffect(() => {
    if (!onChange) return;

    if (mode === "single") {
      const singleValue = JSON.parse(
        JSON.stringify({ ...single, ribbonType: undefined, noData: undefined }),
      );
      onChange(
        single.noData
          ? {
              single: singleValue,
              nodata: single.noData,
            }
          : { single: singleValue },
      );
    } else if (mode === "default") {
      onChange(defaultStyle);
    }
  }, [mode, single, defaultStyle]);

  const bandsList = useMemo(() => {
    return imageryProvider?.bands
      ? Object.keys(imageryProvider?.bands ?? {}).map((item) => ({
          value: Number(item),
          label: `band ${item}`,
          otherKey: Number(item),
        }))
      : [];
  }, [imageryProvider]);

  useEffect(
    debounce(() => {
      setSingle((old) => ({ ...old, displayRange, applyDisplayRange: true }));
    }, 50),
    [displayRange],
  );

  const colStyle = {
    label: 6,
    input: 18,
  };

  return (
    <div className={styles.tiffRenderContainer}>
      <div className={styles.mode}>
        <Radio.Group value={mode} onChange={(e) => setMode(e.target.value)}>
          <Radio value={"default"}>{t("default")}</Radio>
          <Radio value={"single"}>{t("single")}</Radio>
        </Radio.Group>
      </div>
      <div
        className={cn(
          "!flex flex-col gap-2",
          mode === "single" ? styles.show : styles.hide,
        )}
      >
        <FormItem col={colStyle} label={t("selectBand")}>
          {bandsList.length && (
            <Select
              placeholder="band"
              style={{ width: "150px" }}
              optionList={bandsList}
              value={single.band}
              onChange={(val) => {
                setSingle((old) => ({ ...old, band: Number(val) }));
              }}
            />
          )}
        </FormItem>
        <FormItem col={colStyle} label={t("mode")}>
          <RadioGroup
            defaultValue={"continuous"}
            onChange={(e) => {
              setSingle((val) => ({ ...val, type: e.target.value }));
            }}
          >
            {["continuous", "discrete"].map((item) => (
              <Radio key={item} value={item}>
                {item}
              </Radio>
            ))}
          </RadioGroup>
        </FormItem>
        <MultiColorInputItem
          onChange={(colors) => setSingle((old) => ({ ...old, colors }))}
          initialValue={value?.single?.colors as any}
        />
        <FormItem col={colStyle} label={"Display range"}>
          <Slider
            min={currentBand?.min ?? 0}
            max={currentBand?.max ?? 255}
            value={displayRange}
            onChange={(val: any) => setDisplayRange(val)}
            range
          ></Slider>
        </FormItem>
        <FormItem col={colStyle} label={"NoData"}>
          <InputNumber
            defaultValue={single.noData}
            onChange={(val) =>
              setSingle((old) => ({ ...old, noData: Number(val) }))
            }
          />
        </FormItem>
      </div>

      <Divider className="!mt-4" />
    </div>
  );
};

export default TIFFRenderMethods;

export const TIFFRenderFormItem = withField((props: TIFFRenderMethodsProps) => {
  const { validateStatus, ...rest } = props as any;
  return <TIFFRenderMethods {...rest} />;
});
