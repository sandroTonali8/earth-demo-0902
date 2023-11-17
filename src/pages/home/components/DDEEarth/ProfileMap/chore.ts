import * as d3 from "d3";

export function initData() {
  function getRandomValue(min: number, max: number) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  const array = [];
  function getRandomLetter() {
    const alphabet = "abcdefghijklmnopqrstuvwxyz";
    const randomIndex = Math.floor(Math.random() * alphabet.length);
    return alphabet[randomIndex];
  }
  for (let i = 0; i < 100; i++) {
    const obj = {
      lon: getRandomValue(10, 20),
      lat: getRandomValue(10, 20),
      altitude: getRandomValue(10, 20),
      geologicalAge: getRandomValue(10, 20),
      landform: getRandomValue(10, 20) + "m",
      lithology: getRandomLetter() + "-rock",
    };

    array.push(obj);
  }
  return array;
}

function renderSegCount(list: any[]) {
  const result: any = {};

  Object.keys(list[0]).forEach((element) => {
    const uniqueLonSet = new Set();
    for (const obj of list) {
      uniqueLonSet.add(obj[element]);
    }
    result[element] = uniqueLonSet.size;
  });
  return result;
}

interface BandItemType {
  lon: number;
  lat: number;
  altitude: number;
  geologicalAge: number;
  landform: string;
  lithology: string;
}

type BandColType =
  | "lon"
  | "lat"
  | "altitude"
  | "geologicalAge"
  | "landform"
  | "lithology";

export function generataData(initList: BandItemType[]) {
  const colorsss: any = {
    // lon: ["#CB272D", "#FDCDC5"],
    // lat: ["#42004D", "#FFE8FB"],
    // altitude: ["#3C108F", "#F5E8FF"],
    // geologicalAge: ["#063078", "#E8F7FF"],
    // landform: ["#03616C", "#E8FFEA"],
    // lithology: ["#5F940A", "#E8FFEA"],
    lon: ["FireBrick", "#FDCDC5"],
    lat: ["Indigo", "#FFE8FB"],
    altitude: ["BlueViolet", "#F5E8FF"],
    geologicalAge: ["DodgerBlue", "#E8F7FF"],
    landform: ["DarkCyan", "#E8FFEA"],
    lithology: ["DarkGreen", "#E8FFEA"],
  };

  const currentSegIndex: any = {};
  Object.keys(initList[0]).forEach((item) => {
    currentSegIndex[item] = 0;
  });

  const segCount = renderSegCount(initList);

  const newArr: {
    name: string;
    type: string;
    stack: string;
    emphasis: {};
    data: { value: number; itemStyle: { color: string }; effectValue: any }[];
  }[] = [];

  initList.forEach((item, index) => {
    newArr.push({
      name: `current-${index}`,
      type: "bar",
      stack: "total",
      emphasis: {
        // focus: "series",
      },
      data: Object.keys(item).map((col, jIndex) => {
        let color = "";
        const haveSameIndex = newArr.findIndex(
          (before) =>
            before.data[jIndex].effectValue ===
            initList[index][col as BandColType],
        );
        if (haveSameIndex > -1) {
          color = newArr[haveSameIndex].data[jIndex].itemStyle?.color;
        } else {
          color = d3.interpolate(
            colorsss[col][0],
            colorsss[col][1],
          )(currentSegIndex[col] / segCount[col]);
          currentSegIndex[col] += 1;
        }

        return {
          value: 2,
          colorValue: color,
          itemStyle: { color },
          effectValue: initList[index][col as BandColType],
        };
      }),
    });
  });
  return newArr;
}
