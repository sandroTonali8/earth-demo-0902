import { Parser } from "xml2js";

export async function handleGpml() {
  const res = await fetch("./PALEOMAP_PlatePolygons.gpml");
  const content = await res.text();
  console.log(content);

  const parser = new Parser({
    explicitArray: false,
  });
  const json = parser.parseString(content);
  return json;
}
