import { IconRedoStroked } from "@douyinfe/semi-icons";
import { Button, Col, Row, Select, withField } from "@douyinfe/semi-ui";
import { useEffect, useState } from "react";

import Icons from "@/components/Icons";
import useT from "@/hooks/use-t";

import style from "./index.module.scss";

import { NumberInput } from "../FormComponents";
import Tooltip from "../Tooltip";
import { getColorBars, getRandomColorBar } from "./colorFunc";

const { Option } = Select;

const ColorBar = (props: { colors: string[]; extra?: React.ReactNode }) => {
  const { colors, extra } = props;
  const width = (100 / colors.length).toFixed(3) + "%";
  return (
    <div className={style.colorBar}>
      <div className={style.colors}>
        {colors.map((item, index) => (
          <div
            className={style.colorBarItem}
            key={item + index.toString()}
            style={{ backgroundColor: item, width }}
          />
        ))}
      </div>
      <div className={style.extra}>{extra}</div>
    </div>
  );
};

// 色带输入组件
export type MultiColorInputProps = {
  opacityControl?: boolean;
  numberControl?: boolean;
  onChange?: (values: string[]) => void;
  number?: number;
  initialValue?: string[];
  locales?: {
    numberControl?: string;
    opacityControl?: string;
    reverse?: string;
    refresh?: string;
  };
  spans?: {
    numberSpan: {
      label: number;
      slider: number;
      number: number;
    };
    rowSpan: {
      label: number;
      select: number;
    };
  };
};

const MultiColorInput: React.FC<MultiColorInputProps> = ({
  opacityControl,
  numberControl = true,
  onChange,
  number,
  initialValue,
  locales,
  spans,
}) => {
  const t = useT("map.color");
  const [colorNum, setColorNum] = useState(number ?? 2);
  const [selectedIndex, setselectedIndex] = useState(0);
  const [colorBars, setColorBars] = useState<string[][]>([]);
  const [opacity, setOpacity] = useState(100);
  const [reverse, setReverse] = useState<Record<string, boolean>>({});

  const colorBar2AlphaHex = (colors: string[]) => {
    return colors.map((color) => {
      const alpha = Math.floor(2.55 * opacity).toString(16);
      if (alpha.length > 1) return color + alpha;
      return color + "0" + alpha;
    });
  };

  useEffect(() => {
    if (number) setColorNum(number);
  }, [number]);

  const handelChange = (num: null | number = null) => {
    let newColorBars = colorBars;
    // 根据颜色数量更新色带
    if (colorBars.length === 0) {
      newColorBars = getColorBars(number ?? 2, initialValue, reverse);
      setColorBars(newColorBars);
    } else if (num) {
      newColorBars = getColorBars(num, undefined, reverse);
      setColorBars(newColorBars);
    }
    // 颜色更改的回调
    if (onChange) {
      if (opacityControl) {
        const values = colorBar2AlphaHex(newColorBars[selectedIndex]);
        onChange(values);
      } else onChange(newColorBars[selectedIndex]);
    }
  };

  useEffect(() => {
    if (colorBars.length === 0) return;
    handelChange();
  }, [selectedIndex, opacity]);

  useEffect(() => {
    handelChange(colorNum);
  }, [colorNum]);

  const reverseColorBar = (index: number) => {
    const newColorBars = [...colorBars];
    if (index) {
      setReverse({
        ...reverse,
        [index]: !reverse[index],
      });
      newColorBars[index] = newColorBars[index].reverse();
    } else {
      newColorBars[0] = getRandomColorBar(colorNum);
    }
    setColorBars(newColorBars);
    if (selectedIndex === index && onChange) {
      if (opacityControl) {
        const values = colorBar2AlphaHex(newColorBars[index]);
        onChange(values);
      } else onChange(newColorBars[index]);
    }
  };

  return (
    <div className={style.multiColorInput}>
      {numberControl && (
        <NumberInput
          span={{
            label: spans?.numberSpan.label ?? 6,
            slider: spans?.numberSpan.slider ?? 11,
            number: spans?.numberSpan.number ?? 6,
          }}
          item={{
            label: locales?.numberControl ?? t("number"),
            min: 2,
            max: 20,
            step: 1,
          }}
          value={colorNum}
          onChange={(val) => setColorNum(val)}
        />
      )}
      <Row className={style.formItem}>
        <Col span={spans?.rowSpan.label ?? 6} className={style.label}>
          {t("color")}:
        </Col>
        <Col span={spans?.rowSpan.select ?? 16} className={style.input}>
          <Select
            value={selectedIndex}
            onChange={(val) => setselectedIndex(val as number)}
            size={"small"}
            style={{ width: "100%" }}
            renderSelectedItem={(optionNode: any) => optionNode.renderItem}
          >
            {colorBars.map((colorBar, index) => (
              <Option
                value={index}
                key={colorBar[0] + index.toString()}
                colors={colorBar}
                renderItem={<ColorBar colors={colorBar} />}
              >
                <ColorBar
                  colors={colorBar}
                  extra={
                    index === selectedIndex || index === 0 ? (
                      <Tooltip content={index ? t("reverse") : t("refresh")}>
                        <Button
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            reverseColorBar(index);
                          }}
                          theme="borderless"
                          icon={
                            index ? (
                              <Icons.Swap className="colorSvg" />
                            ) : (
                              <IconRedoStroked />
                            )
                          }
                          size="small"
                        />
                      </Tooltip>
                    ) : null
                  }
                />
              </Option>
            ))}
          </Select>
        </Col>
      </Row>
      {opacityControl && (
        <NumberInput
          item={{
            label: locales?.opacityControl ?? "Opacity",
            min: 1,
            max: 100,
            step: 1,
          }}
          value={opacity}
          onChange={(val) => setOpacity(val)}
        />
      )}
    </div>
  );
};

export default MultiColorInput;

export const MultiColorInputItem = (props: MultiColorInputProps) => {
  const { validateStatus, ...rest } = props as any;
  return <MultiColorInput {...rest} />;
};
