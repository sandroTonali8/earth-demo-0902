import DDEEarth from "@/components/DDEEarth";
import RightToolsAndPanels from "@/components/DDEEarth/RightToolsAndPanels";
import ScalablePanel from "@/components/ScalablePanel";
import SubjectTool from "@/components/SubjectTool";
import TopGeotime from "@/components/TopGeotime";
import TopIcons from "@/components/TopIcons";

export default function OldHome() {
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
        <TopIcons />
        <DDEEarth>
          <RightToolsAndPanels />
          <ScalablePanel
            unExpandedStyle={{
              transform: "translateX(-100%)",
            }}
            className="h-[calc(100%-20px)]"
            position={"left"}
            needControlType={"subjectTool"}
          >
            <SubjectTool />
          </ScalablePanel>
        </DDEEarth>
      </div>
    </div>
  );
}
