import DDEEarth from "@/components/DDEEarth";
import LineChart from "@/components/LineChart";
import ScalablePanel from "@/components/ScalablePanel";

export default function Home() {
  return (
    <div className="w-screen h-screen overflow-hidden flex flex-col">
      <div className="flex-1 overflow-hidden">
        <DDEEarth />
      </div>
      <ScalablePanel position={"top"}>
        <LineChart />
      </ScalablePanel>
    </div>
  );
}
