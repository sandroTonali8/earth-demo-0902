import { Image } from "@douyinfe/semi-ui";
import React from "react";

import { array2string, judgeType } from "@/utils/usefulFunc";

interface JSONCardProps {
  json: Record<string, any> | null | undefined;
  style?: React.CSSProperties;
  itemStyle?: React.CSSProperties;
  theme?: "dark";
}
export const JSONCard: React.FC<JSONCardProps> = ({
  json,
  style,
  itemStyle,
}) => {
  return (
    <div className={"font-normal text-sm"} style={style}>
      {json &&
        Object.entries(json).map(([key, value]) => {
          const ifObj = typeof value === "object" && !Array.isArray(value);
          const type = judgeType(value);
          return (
            <div className={"mt-2"} style={itemStyle} key={key}>
              <span className="font-bold">
                {key}
                {ifObj ? "" : ": "}
              </span>
              {ifObj ? (
                <JSONCard
                  json={value}
                  style={{ marginLeft: 15 }}
                  itemStyle={{ marginTop: 0 }}
                />
              ) : Array.isArray(value) ? (
                array2string(value)
              ) : type === "html" ? (
                <div
                  className="p-1 rounded-sm my-1"
                  dangerouslySetInnerHTML={{ __html: value }}
                />
              ) : type === "pic" ? (
                <Image src={value} />
              ) : (
                String(value)
              )}
            </div>
          );
        })}
    </div>
  );
};
