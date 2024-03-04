import { Checkbox, CheckboxGroup, Collapse } from "@douyinfe/semi-ui";

import useT from "@/hooks/use-t";
import { cn } from "@/utils/shadcn";

import style from "./index.module.scss";

const DeepTimeGeo = () => {
  const t = useT("map.deepTimeGeo");

  return (
    <div className={cn("w-[300px] min-h-[500px] rounded-md", style.dataTypes)}>
      <h1 className="text-white text-lg mb-2 pl-[8px] flex items-center gap-2">
        <span className="w-[4px] h-[24px] bg-orange-400" />
        {t("dataTypes")}{" "}
      </h1>
      <Collapse defaultActiveKey="1">
        <Collapse.Panel header="Stratigraphy & environment" itemKey="1">
          <CheckboxGroup
            style={{ width: "100%", color: "white" }}
            defaultValue={["A", "B"]}
          >
            <Checkbox value="A">PBDB</Checkbox>
            <Checkbox value="B">Marcrostrat</Checkbox>
            <Checkbox value="C">Geolexicon</Checkbox>
            <Checkbox value="D">Boucot et al.(2013)</Checkbox>
          </CheckboxGroup>
        </Collapse.Panel>
      </Collapse>
    </div>
  );
};

export default DeepTimeGeo;
