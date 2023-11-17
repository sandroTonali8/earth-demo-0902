export const colors = [
  "#A9A9A9",
  "#006400",
  "#BDB76B",
  "#8B008B",
  "#556B2F",
  "#FF8C00",
  "#9932CC",
  "#8B0000",
  "#E9967A",
  "#8FBC8F",
  "#483D8B",
  "#2F4F4F",
  "#00CED1",
  "#9400D3",
  "#FF1493",
  "#00BFFF",
  "#696969",
  "#1E90FF",
  "#B22222",
  "#FFFAF0",
  "#228B22",
  "#FF00FF",
  "#DCDCDC",
  "#F8F8FF",
  "#FFD700",
  "#DAA520",
  "#808080",
  "#008000",
  "#ADFF2F",
  "#F0FFF0",
  "#FF69B4",
  "#CD5C5C",
  "#4B0082",
  "#FFFFF0",
  "#F0E68C",
  "#E6E6FA",
  "#FFF0F5",
  "#7CFC00",
  "#FFFACD",
  "#ADD8E6",
  "#F08080",
  "#E0FFFF",
  "#FAFAD2",
  "#D3D3D3",
  "#90EE90",
  "#FFB6C1",
  "#FFA07A",
  "#20B2AA",
  "#87CEFA",
  "#778899",
  "#B0C4DE",
  "#FFFFE0",
  "#00FF00",
  "#32CD32",
  "#FAF0E6",
  "#FF00FF",
  "#800000",
  "#66CDAA",
  "#0000CD",
  "#BA55D3",
  "#9370DB",
  "#3CB371",
  "#7B68EE",
  "#00FA9A",
  "#48D1CC",
  "#C71585",
  "#191970",
  "#F5FFFA",
  "#FFE4E1",
  "#FFE4B5",
  "#FFDEAD",
  "#000080",
  "#FDF5E6",
  "#808000",
  "#6B8E23",
  "#FFA500",
  "#FF4500",
  "#DA70D6",
  "#EEE8AA",
  "#98FB98",
  "#AFEEEE",
  "#DB7093",
  "#FFEFD5",
  "#FFDAB9",
  "#CD853F",
  "#FFC0CB",
  "#DDA0DD",
  "#B0E0E6",
  "#800080",
  "#FF0000",
  "#BC8F8F",
  "#4169E1",
  "#8B4513",
  "#FA8072",
  "#F4A460",
  "#2E8B57",
  "#FFF5EE",
  "#A0522D",
  "#C0C0C0",
  "#87CEEB",
  "#6A5ACD",
  "#708090",
  "#FFFAFA",
  "#00FF7F",
  "#4682B4",
  "#D2B48C",
  "#008080",
  "#D8BFD8",
  "#FF6347",
  "#40E0D0",
  "#EE82EE",
  "#F5DEB3",
  "#FFFFFF",
  "#F5F5F5",
  "#FFFF00",
  "#9ACD32",
];

const color1 = [
  "#0ebeff",
  "#10b5f2",
  "#11ace6",
  "#13a3d9",
  "#159acc",
  "#1692bf",
  "#1889b3",
  "#1a80a6",
  "#1b7799",
  "#1d6e8d",
  "#1e6580",
  "#205c73",
  "#225367",
  "#234b5a",
  "#25424d",
  "#273940",
  "#283034",
  "#2a2727",
];
const color2 = [
  "#ff0f0f",
  "#ff1d1d",
  "#ff2b2b",
  "#ff3939",
  "#ff4747",
  "#ff5656",
  "#ff6464",
  "#ff7272",
  "#ff8080",
  "#ff8e8e",
  "#ff9c9c",
  "#ffaaaa",
  "#ffb8b8",
  "#ffc7c7",
  "#ffd5d5",
  "#ffe3e3",
  "#fff1f1",
  "#ffffff",
];
const color3 = [
  "#fb0fff",
  "#fb1dff",
  "#fb2bff",
  "#fc39ff",
  "#fc47ff",
  "#fc56ff",
  "#fc64ff",
  "#fd72ff",
  "#fd80ff",
  "#fd8eff",
  "#fd9cff",
  "#feaaff",
  "#feb8ff",
  "#fec7ff",
  "#fed5ff",
  "#ffe3ff",
  "#fff1ff",
  "#ffffff",
];
const color4 = [
  "#0008f5",
  "#0008e7",
  "#0107d8",
  "#0107ca",
  "#0106bb",
  "#0106ad",
  "#02059f",
  "#020590",
  "#020482",
  "#030473",
  "#030365",
  "#030356",
  "#040248",
  "#04023a",
  "#04012b",
  "#04011d",
  "#05000e",
  "#050000",
];
const color5 = [
  "#04f500",
  "#13e700",
  "#22d800",
  "#30ca00",
  "#3fBb00",
  "#4eAd00",
  "#5d9f00",
  "#6b9000",
  "#7a8200",
  "#897300",
  "#986500",
  "#a65600",
  "#b54800",
  "#c43a00",
  "#d32b00",
  "#e11d00",
  "#f00e00",
  "#ff0000",
];
const color6 = [
  "#f1f500",
  "#edea03",
  "#e9df07",
  "#e6d40a",
  "#e2c90d",
  "#debe11",
  "#dab314",
  "#d7a817",
  "#d39d1b",
  "#cf911e",
  "#cb8622",
  "#c87b25",
  "#c47028",
  "#c0652c",
  "#bc5a2f",
  "#b94f32",
  "#b54436",
  "#b13939",
];

const newColors = [color1, color1, color2, color3, color4, color5, color6];

export function mockDataFun() {
  const arr: any[] = [];
  const colorIndex = [0, 0, 0, 0, 0, 0, 0];

  for (let i = 1; i <= 100; i++) {
    arr.push({
      name: `current-${i}`,
      type: "bar",
      stack: "total",
      emphasis: {
        // focus: "series",
      },
      data: [1, 2, 3, 4, 5, 6].map((item) => {
        const effectValue = Math.floor(Math.random() * 20);
        let color = "";
        if (i > 1) {
          const beforeRow = arr.findIndex(
            (row) =>
              row.data.findIndex(
                (col) => col.effectValue === effectValue && col.jIndex === item,
              ) > -1,
          );
          if (beforeRow > -1) {
            color = arr[beforeRow].data.find(
              (col) => col.effectValue === effectValue && col.jIndex === item,
            ).itemStyle.color;
          } else {
            color = newColors[item][colorIndex[item]++];
          }
        } else {
          color = newColors[item][colorIndex[item]++];
        }
        return {
          value: 2,
          jIndex: item,
          itemStyle: { color },
          years: i,
          effectValue,
        };
      }),
    });
  }
  // console.log('arr', arr);  i不同 j相同 的项中  effectValue值相同的->color设为相同

  return arr;
}

function initData() {
  function getRandomValue(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  const array = [];

  for (let i = 0; i < 100; i++) {
    const obj = {
      index: i,
      lon: getRandomValue(-180, 180),
      lat: getRandomValue(-90, 90),
      altitude: getRandomValue(0, 1000),
      geologicalAge: getRandomValue(0, 10),
      landform: "Landform " + i,
      lithology: "Lithology " + i,
      sediment: getRandomValue(0, 100),
      rock: getRandomValue(0, 100),
      crustal: getRandomValue(0, 100),
      gravity: getRandomValue(0, 100),
      flow: getRandomValue(0, 100),
    };

    array.push(obj);
  }
  return array;
}

function generataData() {
  const initList = initData();
  return initList.map((item, index) => {
    return {
      name: `current-${i}`,
      type: "bar",
      stack: "total",
      emphasis: {
        // focus: "series",
      },
      // data: Object.keys(item).map((col => {

      //   return
      //  }))
    };
  });
}
