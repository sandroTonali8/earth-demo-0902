import fs from "fs";

function changeJson(array) {
  const newArray = [];
  const lineStrings = {};
  for (let i = 0; i < array.length; i++) {
    const item = array[i];
    if (item.Geometries.length > 0) {
      lineStrings[item.FeatureID] = item.Geometries[0].PosList.map((item) => ({
        Latitude: +item.Latitude.toFixed(4),
        Longitude: +item.Longitude.toFixed(4),
      }));
    }
  }

  for (let i = 0; i < array.length; i++) {
    const item = array[i];
    if (item.PlateID !== "701") continue;

    if (
      !item.ChildFeatures ||
      item.ChildFeatures.length === 0 ||
      item.FeatureType !== "TopologicalClosedPlateBoundary"
    )
      continue;
    const newItem = { ...item };
    delete newItem.ChildFeatures;
    delete newItem.Geometries;
    let PosList = [];
    for (let j = 0; j < item.ChildFeatures.length; j++) {
      const childItem = item.ChildFeatures[j].chlid_feature;
      const lineString = lineStrings[childItem.target_feature];
      if (childItem.value_type === ":TopologicalLine") continue;
      if (lineString) {
        PosList = PosList.concat(
          childItem.reverse_order === "true"
            ? lineString.reverse()
            : lineString,
        );
      } else {
        console.log("not found", childItem.target_feature);
        PosList = [];
        break;
      }
    }
    if (PosList.length > 0) {
      newItem.Polygon = [{ PosList }];
      newArray.push(newItem);
    }
  }
  return newArray.sort((a, b) => a.ValidTime.End - b.ValidTime.End);
}

const json1 = JSON.parse(
  fs.readFileSync("./Muller_Plate_Model_250-0.json", "utf8"),
);
const json2 = JSON.parse(
  fs.readFileSync("./Muller_Plate_Model_410-250.json", "utf8"),
);

const array = changeJson(json1.concat(json2));

const jsonString = JSON.stringify(array, null, 2);

fs.writeFile("./data.json", jsonString, (err) => {
  if (err) {
    console.error("保存文件时出错：", err);
    return;
  }
  console.log("文件保存成功！", array.length);
});
