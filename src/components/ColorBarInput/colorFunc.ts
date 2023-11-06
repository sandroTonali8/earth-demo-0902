import { generateAllDiscreteColor } from "./d3colors";

export function randomHexColor() {
  //随机生成十六进制颜色
  let hex = Math.floor(Math.random() * 16777216).toString(16); //生成ffffff以内16进制数
  while (hex.length < 6) {
    //while循环判断hex位数，少于6位前面加0凑够6位
    hex = "0" + hex;
  }
  return "#" + hex; //返回‘#'开头16进制颜色
}

export function getRandomColorBar(num: number) {
  const colorBar: string[] = [];
  for (let i = 0; i < num; i += 1) {
    colorBar.push(randomHexColor());
  }
  return colorBar;
}

export const getDefaultColorBars = (num: number) => {
  const colorBar: any[] = [];
  generateAllDiscreteColor(num).map((colors) => {
    colorBar.push(...colors.values.map((item) => item.colors));
  });
  return colorBar;
};

export const getColorBars = (
  num: number,
  inputColorBar: string[] | undefined = undefined,
  reverse?: Record<number, boolean>,
) => {
  let firstColorBar = getRandomColorBar(num);
  if (inputColorBar?.length === num) firstColorBar = inputColorBar;
  if (inputColorBar?.length === 1)
    firstColorBar = new Array(num).fill(inputColorBar[0]);
  const newColorBars = [
    firstColorBar ?? getRandomColorBar(num),
    ...getDefaultColorBars(num),
  ].map((colorBar, index) => {
    if (reverse?.[index]) return colorBar.reverse();
    return colorBar;
  });

  return newColorBars;
};
