import GeoTime from "@/components/SubjectTool/GeoTime.tsx";

export default function TopGeotime() {
  const setTime = (val: { top: number; base: number }) => {
    console.log("setTime", val);
  };

  return (
    <div className="absolute w-full top-0 left-0 overflow-hidden h-full">
      <GeoTime setParams={setTime} />
    </div>
  );
}
