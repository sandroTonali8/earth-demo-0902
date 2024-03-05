import { useAtom } from "jotai";
import { useEffect } from "react";

import DDEEarth from "@/components/DDEEarth";
import ScalablePanel from "@/components/ScalablePanel";
import SubjectTool from "@/components/SubjectTool";
import TopGeotime from "@/components/TopGeotime";
import TopIcons from "@/components/TopIcons";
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
          const info = res.data.data;
          setCurrentUser(info);
        })
        .catch(() => {
          removeToken();
        });
    }
  }, []);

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
