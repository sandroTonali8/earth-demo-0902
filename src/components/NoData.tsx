import useT from "@/hooks/use-t";

import Icons from "./Icons";

const NoData = () => {
  const t = useT("noData");

  return (
    <div className="w-full h-full flex justify-center ">
      <div className="mt-[45%] flex flex-col items-center gap-2">
        <Icons.NodataImg />
        <span>{t("noData")}</span>
        <span className="text-xs text-[#FFFFFF80]">{t("tipP")}</span>
      </div>
    </div>
  );
};

export default NoData;
