export function SectionTranslate(exp: any[] | string) {
  if (!exp) return null;
  if (typeof exp === "string") {
    return [
      {
        label: "default",
        value: exp,
      },
    ];
  }

  const result: {
    label: string;
    value: string;
  }[] = [];

  let i = 1;
  while (exp[i + 1]) {
    const arr = exp[i];
    if (
      arr[0] === "all" &&
      arr[1][0] === ">=" &&
      arr[2][0] === "<=" &&
      arr[1][2] !== undefined
    ) {
      result.push({
        label:
          Number(arr[1][2].toFixed(2)) + "~" + Number(arr[2][2].toFixed(2)),
        value: exp[i + 1],
      });
    }
    i += 2;
  }
  result.push({
    label: "default",
    value: exp[i],
  });

  return result;
}

export function ValueTranslate(exp: any[] | string) {
  if (!exp) return null;
  if (typeof exp === "string") {
    return [
      {
        label: "default",
        value: exp,
      },
    ];
  }

  const result: {
    label: string;
    value: string;
  }[] = [];

  let i = 1;
  while (exp[i + 1]) {
    const arr = exp[i];
    if (arr[0] === "==") {
      result.push({
        label: arr[2],
        value: exp[i + 1],
      });
    }
    i += 2;
  }
  result.push({
    label: "default",
    value: exp[i],
  });

  return result;
}
