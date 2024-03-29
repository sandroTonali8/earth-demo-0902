import type { SymbolStyle } from "cesium-extends";
import type { RGBColor } from "react-color";

export type GeoJsonCommonStyle = {
  /** 标签 */
  symbol?: SymbolStyle;
  /** 精灵图 **/
  sprite?: {
    url: string;
    params?: Record<string, any>;
  };
};

export type GeoJsonColor = RGBColor | string;

/**
 * 分段和单值渲染的用户自定义样式
 */
export type CustomStyle = {
  /**
   * 自定义区间/值
   */
  label: string | number | [number, number];
  /**
   * css颜色
   */
  value: string;
  /** 图标 */
  image?: string;
}[];
