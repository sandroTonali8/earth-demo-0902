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

function generateColorShades(baseColor) {
  // 将传入的颜色值转换为 RGB 格式
  const rgbBaseColor = hexToRgb(baseColor);

  // 逐步减少亮度值以生成更深的颜色
  const step = Math.floor(255 / 50);

  const colorShades = [];
  for (let i = 0; i < 50; i++) {
    // 计算新的亮度值
    const newLightness = rgbBaseColor.r - step * i;

    // 将新的亮度值应用于 RGB 值
    const newRgbColor = {
      r: newLightness,
      g: newLightness,
      b: newLightness,
    };

    // 将 RGB 颜色转换为十六进制格式
    const newHexColor = rgbToHex(newRgbColor);

    // 将生成的颜色添加到结果数组中
    colorShades.push(newHexColor);
  }

  return colorShades;
}

// 辅助函数：将十六进制颜色转换为 RGB 格式
function hexToRgb(hexColor) {
  const hex = hexColor.replace("#", "");
  const bigint = parseInt(hex, 16);
  const r = (bigint >> 16) & 255;
  const g = (bigint >> 8) & 255;
  const b = bigint & 255;
  return { r, g, b };
}

// 辅助函数：将 RGB 颜色转换为十六进制格式
function rgbToHex(rgbColor) {
  const { r, g, b } = rgbColor;
  const hexR = r.toString(16).padStart(2, "0");
  const hexG = g.toString(16).padStart(2, "0");
  const hexB = b.toString(16).padStart(2, "0");
  return `#${hexR}${hexG}${hexB}`;
}

// 示例使用
const baseColor = "#FFFFFF"; // 白色
const shades = generateColorShades(baseColor);
console.log(shades);

const newColors = [
  0,
  generateColorShades("red"),
  generateColorShades("#FFCC22"),
  generateColorShades("#99FF33"),
  generateColorShades("#33FFFF"),
  generateColorShades("#5599FF"),
  generateColorShades("#E93EFF"),
];

export function mockDataFun() {
  const arr: any[] = [];
  let colorIndex = 0;
  for (let i = 1; i <= 50; i++) {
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
              row.data.findIndex((col) => col.effectValue === effectValue) > -1,
          );
          if (beforeRow > -1) {
            color = arr[beforeRow].data.find(
              (col) => col.effectValue === effectValue,
            ).itemStyle.color;
          } else {
            color = newColors[item][colorIndex];
            colorIndex++;
          }
        } else {
          color = newColors[item][colorIndex];
          colorIndex++;
        }

        return {
          value: 2,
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
