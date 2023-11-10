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
  // const { allLayers, moveLayer, addLayer } = useLayer();

  // useEffect(() => {
  //   addLayer({
  //     method: "geojson",
  //     url: "https://docs.mapbox.com/mapbox-gl-js/assets/earthquakes.geojson",
  //     layerName: "geojson",
  //     renderOptions: {
  //       type: "point",
  //       style: {
  //         type: "single",
  //         config: {
  //           "circle-stroke-color": { r: 255, g: 255, b: 255, a: 1 },
  //           "circle-stroke-width": 1,
  //           opacity: 1,
  //           "label-type": "vector",
  //           color: "green",
  //           "label-size": 10,
  //         },
  //       },
  //     },
  //   })
  //  }, [])

  const [isExpandedB, setExpandedB] = useState(false);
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
      <ScalablePanel
        expandedStyle={{ height: 200 }}
        unExpandedStyle={{ height: 0 }}
        defaultOpen={false}
        needClose={isExpandedB}
        position={"bottom"}
        className="!fixed bottom-0 left-0 right-0 my-0 mx-auto w-[calc(100%-700px)]"
      >
        <LineChart />
      </ScalablePanel>
    </div>
  );
}
