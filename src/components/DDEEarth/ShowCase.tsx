import useUrlState from "@ahooksjs/use-url-state";
import { IconTickCircle } from "@douyinfe/semi-icons";
import { Image, Popover, Spin } from "@douyinfe/semi-ui";
import { useAtom } from "jotai";
import { useEffect, useState } from "react";

import Icons from "@/components/Icons";
import { albumAtom } from "@/globals/album";
import { doubleEarth } from "@/globals/earth";
import { doubleLayerItemsAtom } from "@/globals/layerItems";
import { splitLayersAtom } from "@/globals/splitLayers";
import { useDataSet } from "@/hooks/use-dataset";
import { useLayer } from "@/hooks/use-layer";
import useT from "@/hooks/use-t";
import { getDataAtomByName, getDataSetByName } from "@/services/case";
import { getDatasetById } from "@/services/search";
import { cn } from "@/utils/shadcn";

import BigToolBtn from "./RightToolsAndPanels/BigToolBtn";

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
  const { addAtom, removeLayersByNames } = useLayer();
  const {
    addAtom: addDoubleAtom,
    removeLayersByNames: removeDoubleLayerByNames,
  } = useLayer({
    earth: doubleEarth,
    atom: doubleLayerItemsAtom,
  });
  const { addDataSet, removeDataSetByName } = useDataSet();
  const [, setSplitLayers] = useAtom(splitLayersAtom);
  const [, setAlbum] = useAtom(albumAtom);
  const [, setParams] = useUrlState();

  const cases: CaseProps[] = [
    {
      image: "./showcase/case1.webp",
      onMounted: async () => {
        setParams({
          double: undefined,
        });
        const geological = (await getDataAtomByName("geological map"))[0];
        await addAtom(geological.id);
        const gblu = (await getDataAtomByName("gblu"))[0];
        const layer = await addAtom(gblu.id);
        if (layer) setSplitLayers([layer]);
      },
      onUnmounted: async () => {
        await removeLayersByNames(["geological map", "gblu"]);
      },
    },
    {
      image: "./showcase/case2.webp",
      onMounted: async () => {
        setParams({
          double: undefined,
        });
        const precipitation = (
          await getDataSetByName("paleo-precipitation")
        )[0];
        const dataset = await getDatasetById(precipitation.id);
        await addDataSet(dataset);
        const boucot = (await getDataAtomByName("boucot"))[0];
        await addAtom(boucot.id);
        setAlbum({
          id: dataset.id,
          layers: dataset.layers,
        });
      },
      onUnmounted: async () => {
        await removeLayersByNames(["boucot"]);
        await removeDataSetByName("paleo-precipitation");
        setAlbum({
          id: "",
          layers: [],
        });
      },
    },
    {
      image: "./showcase/case3.webp",
      onMounted: async () => {
        setParams({
          double: undefined,
        });
        const ids1 = await getDataAtomByName("Igneous Rock").then((res) =>
          res.map((atom) => atom.id),
        );
        const ids2 = await getDataAtomByName("Detrital").then((res) =>
          res.map((atom) => atom.id),
        );
        await Promise.all([...ids1, ...ids2].map((id) => addAtom(id)));
      },
      onUnmounted: async () => {
        await removeLayersByNames(["Detrital", "Igneous Rock"]);
      },
    },
    {
      image: "./showcase/case4.webp",
      onMounted: async () => {
        setParams({
          double: "true",
        });
        const Bouguer = (await getDataAtomByName("Bouguer"))[0];
        const Magnetism = (await getDataAtomByName("Magnetism"))[0];
        const Crustal = (await getDataAtomByName("Crustal"))[0];
        await addDoubleAtom(Bouguer.id);
        await addAtom(Crustal.id);
        await addAtom(Magnetism.id);
      },
      onUnmounted: async () => {
        await removeLayersByNames(["Crustal", "Magnetism"]);
        await removeDoubleLayerByNames(["Bouguer"]);
        setParams({
          double: undefined,
        });
      },
    },
  ];

  return (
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
      <div>
        <BigToolBtn
          icon={<Icons.Case className="text-lg" />}
          title={t("showCase")}
          hideTitle={true}
        />
      </div>
    </Popover>
  );
}
