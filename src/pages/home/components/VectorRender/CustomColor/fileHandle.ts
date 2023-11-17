export type CustomColorItem = {
  label: string | number | [number, number];
  value: string;
};

export const exportCustomColor = (
  colors: CustomColorItem[],
  name: string = "customColors",
) => {
  //列标题，逗号隔开
  let str = Object.keys(colors[0]).join(",") + "\n";
  //增加\t为了不让表格显示科学计数法或者其他格式
  colors.forEach((color) => {
    Object.values(color).forEach(
      (val) => (str += (val instanceof Array ? val.join(" ") : val) + "\t,"),
    );
    str += "\n";
  });
  //encodeURIComponent解决中文乱码， \ufeff是 ""
  const uri = "data:text/csv;charset=utf-8,\ufeff" + encodeURIComponent(str);
  //通过创建a标签实现
  const link = document.createElement("a");
  link.href = uri;
  //对下载的文件命名
  link.download = name + ".csv";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

export const HandleCustomColorsFile = (file: File) => {
  return new Promise<CustomColorItem[]>((resolve, reject) => {
    const colors: CustomColorItem[] = [];

    const reader = new FileReader();
    // 用readAsText读取TXT文件内容
    reader.readAsText(file);
    reader.onload = () => {
      const csv = reader.result;
      if (!csv || typeof csv !== "string") {
        reject("empty");
        return;
      }

      const lines = csv.split("\n");
      for (let i = 1; i < lines.length; i += 1) {
        if (!lines[i]) break;
        const arr = lines[i]
          .split(",")
          .map((item) => item.replace("\t", "").trim());
        const label = arr[0].split(" ");
        if (
          label.length === 2 &&
          typeof Number(label[0]) === "number" &&
          typeof Number(label[1]) === "number"
        ) {
          colors.push({
            label: [+label[0], +label[1]],
            value: arr[1],
          });
        } else {
          colors.push({
            label: arr[0],
            value: arr[1],
          });
        }
      }
      // message.success("导入自定义样式" + file.name + "成功");
      resolve(colors);
    };
  });
};
