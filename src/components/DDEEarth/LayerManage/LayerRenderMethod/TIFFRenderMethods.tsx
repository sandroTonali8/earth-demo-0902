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
  TIFFImageryProvider,
  TIFFImageryProviderRenderOptions,
} from "tiff-imagery-provider";

type TIFFRenderMethodsProps = {
  imageryProvider?: TIFFImageryProvider;
  onChange?: (values?: TIFFImageryProviderRenderOptions) => void;
  value?: TIFFImageryProviderRenderOptions;
  renderOptions?: TIFFImageryProviderRenderOptions;
  range?: {
    min: number;
    max: number;
  };
};

type BandListItemType = { value: number; label: string; otherKey: number };

const TIFFRenderMethods: React.FC<TIFFRenderMethodsProps> = ({
  value,
  onChange,
  imageryProvider,
  renderOptions = {},
}) => {
  const t = useT("map.tiff");
  const [bandsList, setBandsList] = useState<BandListItemType[]>([]);
  const [mode, setMode] = useState<"default" | "single" | "multi" | "rgb">(
    "default",
  );
  const [single, setSingle] = useState<
    SingleBandRenderOptions & { ribbonType: string; noData?: number }
  >({
    band: 1,
    colors: [],
    ribbonType: "default",
    type: "continuous",
    domain: [
      imageryProvider?.bands[1]?.min ?? 0,
      imageryProvider?.bands[1]?.max ?? 255,
    ],
    displayRange: [
      imageryProvider?.bands[1]?.min ?? 0,
      imageryProvider?.bands[1]?.max ?? 255,
    ],
    noData: imageryProvider?.noData,
    ...value?.single,
  });

  const currentBand = useMemo(() => {
    return imageryProvider?.bands[single?.band ?? 1] ?? { min: 0, max: 255 };
  }, [imageryProvider, single]);

  const [domain, setDomain] = useState<[number, number]>([
    currentBand.min,
    currentBand.max,
  ]);
  const [displayRange, setDisplayRange] = useState<[number, number]>([
    currentBand.min,
    currentBand.max,
  ]);

  const [multi, setMulti] = useState<MultiBandRenderOptions>({
    r: {
      band: 1,
      ...value?.multi?.r,
    },
    g: {
      band: 2,
      ...value?.multi?.g,
    },
    b: {
      band: 3,
      ...value?.multi?.b,
    },
  });
  const defaultInitStyle = useMemo(() => value, []);

  const defaultStyle = useMemo(() => {
    let style = defaultInitStyle ?? {};
    if (Object.keys(renderOptions).length === 1) {
      style = { ...style, ...renderOptions };
    }

    const keys: Array<keyof TIFFImageryProviderRenderOptions> = Object.keys(
      renderOptions,
    ).filter((key) => key !== "single" && key !== "multi") as Array<
      keyof TIFFImageryProviderRenderOptions
    >;

    keys.forEach((key) => {
      if (style[key] !== renderOptions[key]) {
        (style[key] as any) = renderOptions[key];
      }
    });

    return style;
  }, [defaultInitStyle, renderOptions]);

  useEffect(() => {
    if (!onChange) return;

    if (mode === "single") {
      const singleValue = JSON.parse(
        JSON.stringify({ ...single, ribbonType: undefined, noData: undefined }),
      );
      onChange(
        single.noData
          ? {
              ...defaultStyle,
              multi: undefined,
              single: singleValue,
              nodata: single.noData,
            }
          : {
              ...defaultStyle,
              multi: undefined,
              single: singleValue,
            },
      );
    } else if (mode === "default") {
      onChange(defaultStyle);
    } else if (mode === "multi") {
      const multiValue = JSON.parse(
        JSON.stringify({ ...multi, noData: undefined }),
      );
      onChange({ ...defaultStyle, multi: multiValue });
    }
    if (mode === "rgb") {
      onChange({ convertToRGB: true });
    }
  }, [mode, single, multi]);

  useEffect(() => {
    const fetchBandsList = async () => {
      const bandNum =
        // eslint-disable-next-line no-unsafe-optional-chaining
        (await imageryProvider?._source.getImage()).getSamplesPerPixel() ?? 0;

      const list = Array.from({ length: bandNum }, (_, i) => i + 1).map(
        (item) => ({
          value: Number(item),
          label: `band ${item}`,
          otherKey: Number(item),
        }),
      );
      setBandsList(list);
    };

    fetchBandsList();
  }, [imageryProvider]);

  useEffect(
    debounce(() => {
      setSingle((old) => ({ ...old, domain }));
    }, 50),
    [domain],
  );
  useEffect(
    debounce(() => {
      setSingle((old) => ({ ...old, displayRange, applyDisplayRange: true }));
    }, 50),
    [displayRange],
  );

  const colStyle = {
    label: 6,
    input: 13,
  };

  return (
    <div className={styles.tiffRenderContainer}>
      <div className={styles.mode}>
        <Radio.Group value={mode} onChange={(e) => setMode(e.target.value)}>
          <Radio value={"default"}>{t("default")}</Radio>
          <Radio value={"single"}>{t("single")}</Radio>
          {bandsList.length > 1 && <Radio value={"multi"}>{t("multi")}</Radio>}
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
                setSingle((old) => ({ ...old, band: val as number }));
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
        <FormItem col={colStyle} label={"display Range"}>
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

      <div className={mode === "multi" ? styles.show : styles.hide}>
        <Form<MultiBandRenderOptions>
          layout="horizontal"
          labelPosition="left"
          labelAlign="right"
          onValueChange={debounce((multi) => {
            setMulti((old) => ({ ...old, ...multi }));
          }, 300)}
          initValues={multi}
          style={{
            margin: "10px 0",
          }}
        >
          {["r", "g", "b"].map((band) => (
            <Form.Select
              label={band}
              field={`${band}.band`}
              placeholder="band"
              style={{ width: "150px" }}
              optionList={bandsList}
              labelWidth={100}
            />
          ))}
        </Form>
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
