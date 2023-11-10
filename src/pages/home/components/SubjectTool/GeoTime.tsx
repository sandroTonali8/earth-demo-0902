import { Button, Form } from "@douyinfe/semi-ui";
import { GeoTimeScale } from "@zjugis/geo-timeline";
import { uniqueId } from "lodash";
import { useEffect, useRef, useState } from "react";

import useT from "@/hooks/use-t";
import { getGeoTimeScaleByName } from "@/services/geoTime";

interface GeoTimeProps {
  setParams: (val: any) => void;
  params: {
    top: number;
    base: number;
    keyword?: string;
    page?: number;
  };
  height?: number;
  onSubmit: () => void;
}

const GeoTime = ({
  setParams,
  params = { top: 0, base: 0 },
  height,
  onSubmit: hiddenGeoTime,
}: GeoTimeProps) => {
  const t = useT("map.SubjectTool");

  const formRef = useRef<Form<any> | null>(null);
  const [geoTimeType, setGeoTimeType] = useState("false");
  const geotimeLine = useRef<GeoTimeScale>();

  const id = uniqueId();
  const renderTimeline = async (version: "2020" | "2012", scale: boolean) => {
    const item = document.getElementById(id);
    if (!item) return;
    item.innerHTML = "";
    const timeScale = await getGeoTimeScaleByName(
      version === "2020" ? "GTS2020" : "GTS2012",
    );
    if (timeScale?.data) {
      geotimeLine.current = new GeoTimeScale(item, timeScale.data, {
        intervalSum: (d: { leaf: any; start: number; end: number }) =>
          scale ? (d.leaf ? d.start - d.end : 0) : d.leaf ? 1 : 0,
        onChange: (val: { data: { start: any; end: any } }) => {
          formRef.current?.formApi?.setValues({
            style: geoTimeType,
            base: val.data.start,
            top: val.data.end,
          });
        },
        height: height || 250,
        tickLength: 20,
        neighborWidth: 80,
      });
    }
  };

  useEffect(() => {
    renderTimeline("2020", geoTimeType === "true");
  }, [geoTimeType]);

  const onSubmit = () => {
    // eslint-disable-next-line no-unsafe-optional-chaining
    const { top, base } = formRef.current?.formApi?.getFormState().values;
    setParams({ top, base });
    hiddenGeoTime();
  };
  const onReset = () => {
    formRef.current?.formApi?.setValues({
      style: true,
      top: 0,
      base: 4000,
    });
    if (setParams) {
      setParams({
        base: 4000,
        top: 0,
      });
    }
    if (geotimeLine.current) {
      geotimeLine.current.stage = geotimeLine.current.root.data.name;
    }
  };

  const FormItems = [
    {
      label: t("base"),
      name: "base",
    },
    {
      label: t("top"),
      name: "top",
    },
  ];

  const fields = () => (
    <>
      <Form.RadioGroup
        labelPosition={"left"}
        field="style"
        initValue={geoTimeType}
        label={`${t("style")}:`}
        onChange={(e) => setGeoTimeType(e.target.value)}
      >
        <Form.Radio value="true">{t("equidistance")}</Form.Radio>
        <Form.Radio value="false">{t("UnequallySpaced")}</Form.Radio>
      </Form.RadioGroup>
      {FormItems.map((item) => (
        <Form.InputNumber
          initValue={params[item.name as "base" | "top"]}
          labelPosition={"left"}
          style={{ width: 100 }}
          key={item.name}
          label={`${item.label}:`}
          field={item.name}
        />
      ))}
      <Button htmlType="reset" className="ml-4 mr-2">
        {t("reset")}
      </Button>
      <Button type="primary" htmlType="submit">
        {t("submit")}
      </Button>
    </>
  );

  return (
    <div>
      <div className="w-full" id={id} />
      <Form
        className="mt-2 flex justify-around"
        component={fields}
        ref={formRef}
        layout="horizontal"
        onSubmit={onSubmit}
        onReset={onReset}
      />
    </div>
  );
};

export default GeoTime;
