import DDEEarth from "@/components/DDEEarth";
import ScalablePanel from "@/components/ScalablePanel";
import useT from "@/hooks/use-t";

export default function Home() {
  const t = useT("site");

  return (
    <div className="w-screen h-screen overflow-hidden flex flex-col">
      <div className="flex-1 overflow-hidden">
        <DDEEarth />
      </div>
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
