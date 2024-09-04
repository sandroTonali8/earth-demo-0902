import { useAtom } from "jotai";
import { useEffect } from "react";

import DDEEarth from "@/components/DDEEarth";
import RightToolsAndPanels from "@/components/DDEEarth/RightToolsAndPanels";
import LeftLand from "@/components/LeftLand";
import Reporter from "@/components/Reporter";
import ScalablePanel from "@/components/ScalablePanel";
import TopGeotime from "@/components/TopGeotime";
import { userAtom } from "@/globals/user";
import { getCurrentUser } from "@/services/user";
import { getToken, removeToken } from "@/utils/chore";

export default function Home() {
  const [currentUser, setCurrentUser] = useAtom(userAtom);

  useEffect(() => {
    const token = getToken();
    if (token && token.length >= 36) {
      getCurrentUser()
        .then((res) => {
          if (!!res.data && res.data.code === 200) {
            const info = res.data.data;
            setCurrentUser(info);
          } else {
            setCurrentUser({});
            removeToken();
          }
        })
        .catch(() => {
          removeToken();
        });
    }
  }, []);

  return (
    <div className="w-screen min-h-[720px] h-screen overflow-hidden flex flex-col">
      {/* <Reporter /> */}
      <ScalablePanel
        unExpandedStyle={{ height: 0 }}
        position={"top"}
        defaultOpen={true}
      >
        <TopGeotime />
      </ScalablePanel>

      <div className="flex-1 overflow-hidden relative">
        <div
          className="absolute left-0 top-0 h-full w-0 z-10"
          data-html2canvas-ignore
        >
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
