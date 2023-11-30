import request from "@/utils/request";

export type SpriteConfig = {
  height: number;
  pixelRatio: number;
  visible: boolean;
  width: number;
  x: number;
  y: number;
};
export type SpriteJson = Record<string, SpriteConfig>;
/**
 * 获取精灵图json
 */
export const getSpriteJson = (
  url: string,
  params: Record<string, string> = {},
) => {
  return request<SpriteJson>({
    method: "GET",
    url,
    params,
  });
};
