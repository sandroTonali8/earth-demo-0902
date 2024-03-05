import Icons from "@/components/Icons";
import useT from "@/hooks/use-t";

import BigToolBtn from "./BigToolBtn";

export default function DigitalOutcropBtn() {
  const t = useT("map.menu");

  return (
    <a
      href="https://outcrop3d.deep-time.org/"
      target="_blank"
      className="hover:underline hover:text-primary"
    >
      <BigToolBtn icon={<Icons.Outcrop />} hideTitle={true} title={""} />
      {/*  {t("digitalOutcrop")} */}
    </a>
  );
}
