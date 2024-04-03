import { useAtom } from "jotai";

import Icons from "@/components/Icons";
import { reporterAtom } from "@/globals/reporter";
import useT from "@/hooks/use-t";

import BigToolBtn from "./BigToolBtn";

export default function DigitalOutcropBtn() {
  const t = useT("map.menu");
  const [reporter] = useAtom(reporterAtom);

  return (
    <a
      href="https://outcrop3d.deep-time.org/"
      target="_blank"
      className="hover:underline hover:text-primary"
      onClick={() => {
        reporter?.sendClkEvent("clk", "EarthExplorer_app_digitalOutcrop");
      }}
    >
      <BigToolBtn icon={<Icons.Outcrop />} hideTitle={true} title={""} />
      {/*  {t("digitalOutcrop")} */}
    </a>
  );
}
