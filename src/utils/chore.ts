export function getUrlShowData() {
  const type = new URLSearchParams(location.search).get("type") ?? "geojson";
  const dataUrl = new URLSearchParams(location.search).get("dataUrl");
  const id = new URLSearchParams(location.search).get("id");

  return (dataUrl && type) || (id && type)
    ? {
        type,
        dataUrl: dataUrl ?? undefined,
        id: id ?? undefined,
      }
    : null;
}
