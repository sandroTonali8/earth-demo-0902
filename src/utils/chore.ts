export function getUrlShowData() {
  const type = new URLSearchParams(location.search).get("type") ?? "geojson";
  const dataUrl = new URLSearchParams(location.search).get("dataUrl");
  const atomId = new URLSearchParams(location.search).get("atomId");

  return dataUrl || atomId
    ? {
        type,
        dataUrl: dataUrl ?? undefined,
        atomId: atomId ?? undefined,
      }
    : null;
}
