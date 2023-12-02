import { useAtom } from "jotai";
import { useEffect, useState } from "react";

import ScalablePanel from "@/components/ScalablePanel";
import TopGeotime from "@/components/TopGeotime";
import { subjectAtom } from "@/globals/subject";

import DDEEarth from "./components/DDEEarth";
import SubjectTool from "./components/SubjectTool";
import TopIcons from "./components/TopIcons";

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
    </div>
  );
}
