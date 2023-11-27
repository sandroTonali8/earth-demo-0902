import * as d3 from "d3";

export function generataData(data: API.ProfileMapResult) {
  const colorBars: Record<string, string[]> = {
    altitude: ["#cfaf0f", "#E8FFEA"],
    crustal: ["FireBrick", "#FDCDC5"],
    gravity: ["BlueViolet", "#F5E8FF"],
    magnetism: ["DodgerBlue", "#E8F7FF"],
  };
  const minMax: Record<string, { min: number; max: number }> = {};
  Object.keys(colorBars).map((type) => {
    const values = data.list.map((item: any) => item[type]);
    const min = Math.min(...values);
    const max = Math.max(...values);

    minMax[type] = {
      min,
      max,
    };
  });

  const res = data.list.map((item: any) => {
    const list: any[] = [];

    list.push(
      ...[
        "crustal",
        "gravity",
        "magnetism",
        "lithology",
        "altitude",
        "landform",
      ].map((type) => {
        const val = item[type];
        let color: string;
        if (typeof val === "number") {
          const { min, max } = minMax[type];
          color =
            val === null
              ? "black"
              : d3.interpolate(
                  colorBars[type][1],
                  colorBars[type][0],
                )((val - min) / (max - min));
        } else {
          color = (data.legend as any)[type][val];
        }
        return {
          value: 1,
          colorValue: color,
          itemStyle: {
            color,
          },
          effectValue: val,
        };
      }),
    );

    return {
      type: "bar",
      stack: "total",
      data: list,
    };
  });

  return res;
}
