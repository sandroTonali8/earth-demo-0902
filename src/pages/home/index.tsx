import { useAtom } from "jotai";
import { useEffect, useState } from "react";

import ScalablePanel from "@/components/ScalablePanel";
import TopGeotime from "@/components/TopGeotime";
import { subjectAtom } from "@/globals/subject";

import DDEEarth from "./components/DDEEarth";
import LineChart from "./components/LineChart";
import SubjectTool from "./components/SubjectTool";
import TopIcons from "./components/TopIcons";

export default function Home() {
  const [controlSwitch, setControlSwitch] = useState("hode");
  const changeTopExpanded = (expand: any) => {
    onClickOther();
  };

  const [{ name: subName }] = useAtom(subjectAtom);

  useEffect(() => {
    if (subName) {
      setControlSwitch("on");
      setTimeout(() => {
        setControlSwitch("on");
      }, 0);
    } else {
      setControlSwitch("off");
    }
  }, [subName]);
  const onClickOther = () => {
    setControlSwitch("off");
  };

  return (
    <div className="w-screen h-screen overflow-hidden flex flex-col">
      <ScalablePanel
        unExpandedStyle={{ height: 0 }}
        position={"top"}
        changeExpanded={changeTopExpanded}
        defaultOpen={true}
      >
        <TopGeotime />
      </ScalablePanel>
      <div
        className="flex-1 overflow-hidden relative"
        onClick={() => onClickOther()}
      >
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
        expandedStyle={{ height: 220 }}
        unExpandedStyle={{ height: 0 }}
        defaultOpen={false}
        controlSwitch={controlSwitch}
        position={"bottom"}
        className="!fixed bottom-0 left-0 right-0 my-0 mx-auto w-[calc(100%-700px)]"
      >
        <LineChart />
      </ScalablePanel>
    </div>
  );
}
