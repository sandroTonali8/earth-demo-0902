import { useState } from "react";

import ScalablePanel from "@/components/ScalablePanel";
import TopGeotime from "@/components/TopGeotime";
import { useDataSet } from "@/hooks/use-dataset";
import { useLayer } from "@/hooks/use-layer";

import DDEEarth from "./components/DDEEarth";
import LineChart from "./components/LineChart";
import SubjectTool from "./components/SubjectTool";
import TopIcons from "./components/TopIcons";

export default function Home() {
  const { allLayers } = useLayer();
  const { dataSet } = useDataSet();

  const [isExpandedB, setExpandedB] = useState(true);
  const changeTopExpanded = (expand: any) => {
    setExpandedB(expand);
  };

  return (
    <div className="w-screen h-screen overflow-hidden flex flex-col">
      <ScalablePanel
        expandedStyle={{ height: 134 }}
        unExpandedStyle={{ height: 0 }}
        position={"top"}
        changeExpanded={changeTopExpanded}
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
            needControlType={"subjectTool"}
          >
            <SubjectTool />
          </ScalablePanel>
        </DDEEarth>
      </div>
      {allLayers.length === 0 && dataSet.length === 0 && (
        <ScalablePanel
          expandedStyle={{ height: 200 }}
          unExpandedStyle={{ height: 0 }}
          defaultOpen={false}
          needClose={isExpandedB}
          position={"bottom"}
          className="!fixed bottom-0 left-0 right-0  my-0 mx-auto w-[76%]"
        >
          <LineChart />
        </ScalablePanel>
      )}
    </div>
  );
}
