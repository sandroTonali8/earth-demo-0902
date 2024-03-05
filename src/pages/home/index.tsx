import DDEEarth from "@/components/DDEEarth";
import RightToolsAndPanels from "@/components/DDEEarth/RightToolsAndPanels";
import LeftLand from "@/components/LeftLand";
import ScalablePanel from "@/components/ScalablePanel";
import TopGeotime from "@/components/TopGeotime";

export default function Home() {
  return (
    <div className="w-screen h-screen overflow-hidden flex flex-col">
      <ScalablePanel
        unExpandedStyle={{ height: 0 }}
        position={"top"}
        defaultOpen={true}
      >
        <TopGeotime />
      </ScalablePanel>

      <div className="flex-1 overflow-hidden relative">
        <div className="absolute left-0 top-0 h-full w-0 z-10">
          <ScalablePanel
            unExpandedStyle={{
              transform: "translateX(-100%)",
            }}
            className="absolute h-[calc(100%)]"
            position={"left"}
            needControlType={"subjectTool"}
          >
            <LeftLand />
          </ScalablePanel>
        </div>
        <DDEEarth>
          <RightToolsAndPanels />
        </DDEEarth>
      </div>
    </div>
  );
}
