import useUrlState from "@ahooksjs/use-url-state";
import { IconTickCircle } from "@douyinfe/semi-icons";
import { Image, Popover, Spin } from "@douyinfe/semi-ui";
import { useAtom } from "jotai";
import { useEffect, useState } from "react";

import Icons from "@/components/Icons";
import Tooltip from "@/components/Tooltip";
import { albumAtom } from "@/globals/album";
import { splitLayersAtom } from "@/globals/splitLayers";
import { useDataSet } from "@/hooks/use-dataset";
import { useLayer } from "@/hooks/use-layer";
import useT from "@/hooks/use-t";
import { getDatasetById } from "@/services/search";
import { cn } from "@/utils/shadcn";

interface CaseProps {
  image: string;
  onMounted: () => Promise<void>;
  onUnmounted: () => Promise<void>;
}
export function Case({ image, onMounted, onUnmounted }: CaseProps) {
  const t = useT("map.menu");
  const [loading, setLoading] = useState(false);
  const [active, setActive] = useState(false);

  return (
    <div
      onClick={async () => {
        setLoading(true);
        if (!active) {
          await onMounted();
        }
        if (active) {
          await onUnmounted();
        }
        setLoading(false);
        setActive((old) => {
          return !old;
        });
      }}
      title={t("loadCase")}
      className={cn("cursor-pointer relative")}
    >
      <Spin spinning={loading} tip={t("loading")}>
        <Image
          preview={false}
          src={image}
          className={cn(
            "shadow w-40 rounded hover:shadow-lg box-border transition-all",
          )}
        />
      </Spin>
      {active && (
        <div className="absolute w-full h-full left-0 top-0 flex justify-center items-center text-white bg-component-background">
          <IconTickCircle size="large" />
        </div>
      )}
    </div>
  );
}

export default function ShowCase() {
  const t = useT("map.menu");
  const { addAtom, removeLayerByIds } = useLayer();
  const { addDataSet, removeDataSetById } = useDataSet();
  const [, setSplitLayers] = useAtom(splitLayersAtom);
  const [, setAlbum] = useAtom(albumAtom);

  const cases: CaseProps[] = [
    {
      image: "./showcase/case1.webp",
      onMounted: async () => {
        await addAtom(515);
        const layer = await addAtom(513);
        if (layer) setSplitLayers([layer]);
      },
      onUnmounted: async () => {
        await removeLayerByIds(["515", "513"]);
      },
    },
    {
      image: "./showcase/case2.webp",
      onMounted: async () => {
        const dataset = await getDatasetById(346);
        await addDataSet(dataset);
        await addAtom(537);
        setAlbum({
          id: dataset.id,
          layers: dataset.layers,
        });
      },
      onUnmounted: async () => {
        await removeLayerByIds(["537"]);
        await removeDataSetById("346");
        setAlbum({
          id: "",
          layers: [],
        });
      },
    },
    {
      image: "./showcase/case3.webp",
      onMounted: async () => {
        await Promise.all([530, 531, 522, 524].map((id) => addAtom(id)));
      },
      onUnmounted: async () => {
        await removeLayerByIds(["530", "531", "522", "524"]);
      },
    },
    {
      image: "./showcase/case4.webp",
      onMounted: async () => {
        await Promise.all([526, 527, 528].map((id) => addAtom(id)));
      },
      onUnmounted: async () => {
        await removeLayerByIds(["526", "527", "528"]);
      },
    },
  ];

  return (
    <div>
      <Popover
        position="left"
        className="!rounded !bg-transparent !shadow-none"
        keepDOM
        content={
          <div className="flex flex-col gap-2 bg-[#444F52]/90 shadow p-2 rounded mr-4">
            {cases.map((item, index) => {
              return <Case key={index} {...item} />;
            })}
          </div>
        }
      >
        <div
          className={cn(
            "bg-component-background border-[0.5px] border-white/20 !rounded-full cursor-pointer flex items-center h-10 px-[0.125rem] parent:hover",
          )}
        >
          <div
            className={cn(
              "inline-flex cursor-pointer items-center justify-center text-sm font-medium focus:outline-none focus:bg-primary fill-white disabled:pointer-events-none disabled:opacity-50 data-[state=open]:bg-transparent relative rounded-full w-9 h-9 bg-white/[0.15] group-hover:bg-primary/80",
            )}
          >
            <Icons.Case className="text-lg" />
          </div>
          <div className="text-white flex-1 p-[11px] text-center">
            {t("showCase")}
          </div>
        </div>
      </Popover>
    </div>
  );
}
