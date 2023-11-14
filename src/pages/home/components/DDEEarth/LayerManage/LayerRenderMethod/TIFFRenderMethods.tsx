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
import { useEffect, useMemo, useRef, useState } from "react";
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
  const t = useT("tiff");
  const formRef = useRef<Form<any> | null>(null);
  const [mode, setMode] = useState<"default" | "single" | "multi" | "rgb">(
    "default",
  );
  const [single, setSingle] = useState<
    SingleBandRenderOptions & { ribbonType: string; noData: number }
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
  console.log("imageryProvider", imageryProvider);

  const currentBand = useMemo(() => {
    return imageryProvider?.bands[single?.band ?? 1];
  }, [imageryProvider, single]);

  const [domain, setDomain] = useState<[number, number]>([
    currentBand.min,
    currentBand.max,
  ]);
  const [displayRange, setDisplayRange] = useState<[number, number]>([
    currentBand.min,
    currentBand.max,
  ]);

  const [multi, setMulti] = useState<
    MultiBandRenderOptions & { noData?: number }
  >({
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
    noData: imageryProvider?.noData,
  });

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
    } else if (mode === "multi") {
      const multiValue = JSON.parse(
        JSON.stringify({ ...multi, noData: undefined }),
      );
      onChange({ multi: multiValue, nodata: multi.noData });
    }
    if (mode === "rgb") {
      onChange({ convertToRGB: true });
    }
  }, [mode, single, defaultStyle, multi]);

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
      setSingle((old) => ({ ...old, domain }));
    }, 400),
    [domain],
  );
  useEffect(
    debounce(() => {
      setSingle((old) => ({ ...old, displayRange }));
    }, 400),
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
        </Radio.Group>
      </div>
      <div
        className={cn(
          "!flex flex-col gap-1",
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
                setSingle((old) => ({ ...old, bands: val }));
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
          field="colors"
          onChange={(colors) => setSingle((old) => ({ ...old, colors }))}
          initialValue={value?.single?.colors as any}
          noLabel
        />
        <FormItem col={colStyle} label={"domain"}>
          <Slider
            min={currentBand?.min ?? 0}
            max={currentBand?.max ?? 255}
            value={domain}
            onChange={(val: any) => setDomain(val)}
            range
          ></Slider>
        </FormItem>
        <FormItem col={colStyle} label={"display Range"}>
          <Slider
            min={currentBand?.min ?? 0}
            max={currentBand?.max ?? 255}
            value={displayRange}
            onChange={(val: any) => setDisplayRange(val)}
            range
          ></Slider>
        </FormItem>
        <FormItem col={colStyle} label={"expression"}>
          <TextArea
            placeholder={t("expressionPlaceholder")}
            rows={4}
            onEnterPress={(e: any) =>
              setSingle((old) => ({ ...old, expression: e.target.value }))
            }
            style={{ height: 100, width: 200 }}
          />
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
          labelWidth={52}
        >
          {["r", "g", "b"].map((band) => (
            <Row key={band}>
              <Col span={8}>
                <Form.InputNumber
                  label={band}
                  field={`${band}.band`}
                  step={1}
                  min={1}
                />
              </Col>
              <Col span={8}>
                <Form.InputNumber label={"min"} field={`${band}.min`} />
              </Col>
              <Col span={8}>
                <Form.InputNumber label={"max"} field={`${band}.max`} />
              </Col>
            </Row>
          ))}
          <Form.InputNumber field="noData" label="noData:" />
        </Form>
      </div>
      <Divider />
    </div>
  );
};

export default TIFFRenderMethods;

export const TIFFRenderFormItem = withField((props: TIFFRenderMethodsProps) => {
  const { validateStatus, ...rest } = props as any;
  return <TIFFRenderMethods {...rest} />;
});
