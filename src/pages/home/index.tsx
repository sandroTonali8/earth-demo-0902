import DDEEarth from "@/components/DDEEarth";
import LineChart from "@/components/LineChart";
import ScalablePanel from "@/components/ScalablePanel";
import SubjectTool from "@/components/SubjectTool";
import TopGeotime from "@/components/TopGeotime";
import TopIcons from "@/components/TopIcons";
import { LayerHook } from "@/hooks/use-layer";
import useT from "@/hooks/use-t";

export default function Home() {
  const t = useT("site");
  const { allLayers } = LayerHook.useHook();

  return (
    <div className="w-screen h-screen overflow-hidden flex flex-col">
      <ScalablePanel
        expandedStyle={{ height: 250 }}
        unExpandedStyle={{ height: 0 }}
        position={"top"}
        defaultOpen={false}
      >
        <TopGeotime />
      </ScalablePanel>
      <div className="flex-1 overflow-hidden relative">
        <TopIcons />
        <DDEEarth>
          <ScalablePanel
            unExpandedStyle={{
              transform: "translateX(-100%)",
            }}
            className="h-[calc(100%-20px)]"
            position={"left"}
          >
            <SubjectTool />
          </ScalablePanel>
        </DDEEarth>
      </div>
      {allLayers.length === 0 && (
        <ScalablePanel
          expandedStyle={{ height: 200 }}
          unExpandedStyle={{ height: 0 }}
          position={"bottom"}
        >
          <LineChart />
        </ScalablePanel>
      )}
    </div>
  );
}
