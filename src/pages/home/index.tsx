import DDEEarth from "@/components/DDEEarth";
import ScalablePanel from "@/components/ScalablePanel";
import SubjectTool from "@/components/SubjectTool";

export default function Home() {
  return (
    <div className="w-screen h-screen overflow-hidden flex flex-col">
      <div className="flex-1 overflow-hidden">
        <DDEEarth />
      </div>
      {/* <ScalablePanel position={"top"} /> */}
      <ScalablePanel position={"left"} children={<SubjectTool />} />
    </div>
  );
}
