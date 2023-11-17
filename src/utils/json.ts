export const safeJSONParse = (
  str: any,
  defaultValue = {},
): Record<string, any> => {
  if (str === null) return defaultValue;

  if (typeof str === "object") return str;

  try {
    return JSON.parse(str);
  } catch (e) {
    return defaultValue;
  }
};

export const safeJSONStringify = (obj: any, defaultValue = "{}") => {
  try {
    return JSON.stringify(obj);
  } catch (e) {
    return defaultValue;
  }
};
