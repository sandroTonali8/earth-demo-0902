import Icons from "@/components/Icons";
import DigitalOIcon from "@/components/Icons/DigitalOutcrop.png";
import useT from "@/hooks/use-t";

import BigToolBtn from "./BigToolBtn";

export default function DigitalOutcropBtn() {
  const t = useT("map.menu");

  return (
    <BigToolBtn
      onClick={() => window.open("https://outcrop3d.deep-time.org/")}
      icon={<img src={DigitalOIcon} alt="" />}
      title={t("digitalOutcrop")}
    />
  );
}
