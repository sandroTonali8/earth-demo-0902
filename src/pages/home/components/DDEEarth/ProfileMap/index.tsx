import useT from "@/hooks/use-t";
import { cn } from "@/utils/shadcn";

import style from "./index.module.scss";

const DeepTimeGeo = () => {
  const t = useT("map.deepTimeGeo");

  return (
    <div className={cn("w-[600px] min-h-[500px] rounded-md", style.profileMap)}>
      <label className="text-white">数据详情</label>
    </div>
  );
};

export default DeepTimeGeo;
