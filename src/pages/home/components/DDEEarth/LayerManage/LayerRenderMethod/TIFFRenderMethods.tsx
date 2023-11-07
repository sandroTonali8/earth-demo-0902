import { IconTick } from "@douyinfe/semi-icons";
import {
  Col,
  Divider,
  Form,
  Input,
  InputNumber,
  Radio,
  RadioGroup,
  Row,
  TextArea,
  withField,
} from "@douyinfe/semi-ui";
import { debounce } from "lodash";
import { useEffect, useMemo, useRef, useState } from "react";
import React from "react";

import { MultiColorInputItem } from "@/components/ColorBarInput";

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
      console.log("onChange");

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
    return Object.keys(imageryProvider?.bands).map((item) => ({
      value: Number(item),
      label: `band ${item}`,
      otherKey: Number(item),
    }));
  }, [imageryProvider]);

  const currentBand = useMemo(() => {
    return imageryProvider?.bands[single?.band ?? 1];
  }, [imageryProvider, single]);

  return (
    <div className={styles.tiffRenderContainer}>
      <div className={styles.mode}>
        <Radio.Group value={mode} onChange={(e) => setMode(e.target.value)}>
          <Radio value={"default"}>默认样式</Radio>
          <Radio value={"single"}>单波段</Radio>
          <Radio value={"multi"}>多波段</Radio>
          <Radio value={"rgb"}>RGB</Radio>
        </Radio.Group>
      </div>

      <div className={mode === "single" ? styles.show : styles.hide}>
        <Form<SingleBandRenderOptions>
          labelPosition="left"
          ref={formRef}
          labelAlign="right"
          onValueChange={debounce((single) => {
            const singleValue = JSON.parse(
              JSON.stringify({ ...single, ribbonType: undefined }),
            );
            setSingle(singleValue);
          }, 300)}
          initValues={single}
          style={{
            margin: "10px 0",
          }}
          labelWidth={"22%"}
        >
          {({ formState }) => (
            <React.Fragment>
              <Form.Select
                field={"band"}
                placeholder="band"
                // defaultValue={bandsList[0]}
                style={{ width: 180 }}
                optionList={bandsList}
              />
              {/* <Form.RadioGroup label={"colorType:"} field={"ribbonType"}>
                <Radio value={"default"}>Default</Radio>
                <Radio value={"custom"}>Custom</Radio>
              </Form.RadioGroup> */}
              {/* {formState.values.ribbonType === "default" ? ( */}
              <Form.RadioGroup label={"模式:"} field={"type"}>
                {["continuous", "discrete"].map((item) => (
                  <Form.Radio key={item} value={item}>
                    {item}
                  </Form.Radio>
                ))}
              </Form.RadioGroup>
              {/* ) : null} */}
              <MultiColorInputItem
                field="colors"
                initialValue={value?.single?.colors as any}
                noLabel
              />
              <Form.Slider
                label={"domain:"}
                field={"domain"}
                min={currentBand?.min ?? 0}
                max={currentBand?.max ?? 255}
                range
              ></Form.Slider>
              <Form.Slider
                label={"displayRange:"}
                field={"displayRange"}
                min={currentBand?.min ?? 0}
                max={currentBand?.max ?? 255}
                range
              ></Form.Slider>
              <Form.TextArea
                style={{ height: 70 }}
                field="expression"
                label="Expression:"
                placeholder="expression"
              />
              <Form.InputNumber field="noData" label="noData:" />
            </React.Fragment>
          )}
        </Form>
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
