export type RenderOptionFormType =
  | "radio"
  | "select"
  | "fieldSelect"
  | "fieldSelectNumber"
  | "imageSelect"
  | "input"
  | "color"
  | "colorBar"
  | "number"
  | "numberRange";

/**
 * 表单
 */
export type RenderConfigFormType<Schema = Record<any, any>> = {
  /**
   * 字段
   */
  field: keyof Schema;
  /**
   * 字段名
   */
  label: string;
  /**
   * 类型
   */
  type: RenderOptionFormType;
  /**
   * radio, select需要的枚举
   */
  options?:
    | {
        label: string;
        value: any;
      }[]
    | any[];
  /** color颜色选择返回值类型, 默认rgba */
  mode?: "rgb" | "hex" | "hsl";
  /**
   * 数值步长
   */
  step?: number;
  /**
   * 数值上下界
   */
  range?: [number, number];
  /**
   * 默认值
   */
  default?: any;
  /**
   * 符合关联字段值后显示,配合radio使用
   */
  relation?: [keyof Schema, string | string[]] | ((values: Schema) => boolean);
  /**
   * 色带数量关联字段名
   */
  colorNums?: keyof Schema;
  /**
   * 当某字段等于右侧值时，不更新
   */
  delayChange?: [keyof Schema, any] | ((values: Schema) => boolean);
  /**
   * 自定义色带所需的关键词, 单值字段 | [字段名称, 分段类型]
   */
  custom?: [string] | [string, string];
};

export type RenderConfigOptionType<Entity = Record<any, any>> = {
  /**
   * 功能key
   */
  key: string;
  /**
   * 功能名称
   */
  label?: string;
  form: RenderConfigFormType<Entity>[];
  transform?: (values: Entity, id: string) => any;
  initialValues?: Entity;
};

export type RenderConfigType = {
  /**
   * 方案key
   */
  key: "single" | "section" | "value" | "bubble" | "height";
  /**
   * 方案名称
   */
  title: string;
  /**
   * 字段值要求,至少需要何种类型的字段
   */
  needColumnType?: "number" | "string";
  /**
   * 图标
   */
  pic?: string;
  /**
   * 字段值要求,至少需要何种类型的字段
   */
  enable?: string[];
  option: RenderConfigOptionType<any>;
};
