import DDEEarth from "@/components/DDEEarth";
import ScalablePanel from "@/components/ScalablePanel";
import SubjectTool from "@/components/SubjectTool";
import useT from "@/hooks/use-t";

export default function Home() {
  const t = useT("site");

  return (
    <div className="w-screen h-screen overflow-hidden flex flex-col">
      <div className="flex-1 overflow-hidden">
        <DDEEarth />
      </div>
      {/* <ScalablePanel position={"top"} /> */}
      <ScalablePanel
        position={"left"}
        children={<SubjectTool />}
        expandedStyle={{
          width: 220,
        }}
        unExpandedStyle={{
          width: 0,
        }}
      />
      <ScalablePanel
        position={"top"}
        expandedStyle={{
          height: 200,
        }}
        unExpandedStyle={{
          height: 0,
        }}
      >
        {t("title")}
      </ScalablePanel>
    </div>
  );
}
