import { __toESM } from "./chunk-2LSFTFF7.js";
import { require_prop_types } from "./chunk-4BI2WBEL.js";
import {
  BASE_CLASS_PREFIX,
  BaseComponent,
  LocaleConsumer,
  col_default,
  getDataAttr,
  require_noop,
  row_default,
  spin_default,
} from "./chunk-57OPCECK.js";
import { require_classnames } from "./chunk-D6SQWUSH.js";
import { require_react } from "./chunk-SOSU2OUM.js";

// node_modules/@douyinfe/semi-ui/lib/es/list/index.js
import "E:/WORK/explorer-demo/explorer-demo/node_modules/@douyinfe/semi-foundation/lib/es/list/list.css";

// node_modules/@douyinfe/semi-ui/lib/es/list/index.js
var import_noop2 = __toESM(require_noop());
var import_react3 = __toESM(require_react());
var import_classnames2 = __toESM(require_classnames());
var import_prop_types2 = __toESM(require_prop_types());

// node_modules/@douyinfe/semi-foundation/lib/es/list/constants.js
var cssClasses = {
  PREFIX: `${BASE_CLASS_PREFIX}-list`,
};
var strings = {
  SIZE: ["large", "small", "default"],
  LAYOUT: ["vertical", "horizontal"],
  ALIGN: ["flex-start", "flex-end", "center", "baseline", "stretch"],
};

// node_modules/@douyinfe/semi-ui/lib/es/list/item.js
var import_noop = __toESM(require_noop());
var import_react2 = __toESM(require_react());
var import_classnames = __toESM(require_classnames());
var import_prop_types = __toESM(require_prop_types());

// node_modules/@douyinfe/semi-ui/lib/es/list/list-context.js
var import_react = __toESM(require_react());
var ListContext = import_react.default.createContext(null);
var list_context_default = ListContext;

// node_modules/@douyinfe/semi-ui/lib/es/list/item.js
var __rest = function (s, e) {
  var t = {};
  for (var p in s)
    if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
      t[p] = s[p];
  if (s != null && typeof Object.getOwnPropertySymbols === "function")
    for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
      if (
        e.indexOf(p[i]) < 0 &&
        Object.prototype.propertyIsEnumerable.call(s, p[i])
      )
        t[p[i]] = s[p[i]];
    }
  return t;
};
var prefixCls = cssClasses.PREFIX;
var ListItem = class extends import_react2.PureComponent {
  wrapWithGrid(content) {
    const { grid } = this.context;
    const { gutter, justify, type, align } = grid,
      rest = __rest(grid, ["gutter", "justify", "type", "align"]);
    return import_react2.default.createElement(
      col_default,
      Object.assign({}, rest),
      content,
    );
  }
  render() {
    const _a = this.props,
      {
        header,
        main,
        className,
        style,
        extra,
        children,
        align,
        onClick,
        onRightClick,
        onMouseEnter,
        onMouseLeave,
      } = _a,
      rest = __rest(_a, [
        "header",
        "main",
        "className",
        "style",
        "extra",
        "children",
        "align",
        "onClick",
        "onRightClick",
        "onMouseEnter",
        "onMouseLeave",
      ]);
    const {
      onRightClick: contextOnRightClick,
      onClick: contextOnClick,
      grid: contextGrid,
    } = this.context;
    const handleContextMenu = onRightClick ? onRightClick : contextOnRightClick;
    const handleClick = onClick ? onClick : contextOnClick;
    const itemCls = (0, import_classnames.default)(
      `${prefixCls}-item`,
      className,
    );
    const bodyCls = (0, import_classnames.default)(`${prefixCls}-item-body`, {
      [`${prefixCls}-item-body-${align}`]: align,
    });
    let body;
    if (header || main) {
      body = import_react2.default.createElement(
        "div",
        {
          className: bodyCls,
        },
        header
          ? import_react2.default.createElement(
              "div",
              {
                className: `${prefixCls}-item-body-header`,
              },
              header,
            )
          : null,
        main
          ? import_react2.default.createElement(
              "div",
              {
                className: `${prefixCls}-item-body-main`,
              },
              main,
            )
          : null,
      );
    }
    let content =
      // eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-noninteractive-element-interactions
      import_react2.default.createElement(
        "li",
        Object.assign(
          {
            className: itemCls,
            style,
            onClick: handleClick,
            onContextMenu: handleContextMenu,
            onMouseEnter,
            onMouseLeave,
          },
          getDataAttr(rest),
        ),
        body ? body : null,
        children,
        extra
          ? import_react2.default.createElement(
              "div",
              {
                className: `${prefixCls}-item-extra`,
              },
              extra,
            )
          : null,
      );
    if (this.context && contextGrid) {
      content = this.wrapWithGrid(content);
    }
    return content;
  }
};
ListItem.contextType = list_context_default;
ListItem.propTypes = {
  extra: import_prop_types.default.node,
  header: import_prop_types.default.node,
  main: import_prop_types.default.node,
  align: import_prop_types.default.oneOf(strings.ALIGN),
  className: import_prop_types.default.string,
  children: import_prop_types.default.node,
  style: import_prop_types.default.object,
  onClick: import_prop_types.default.func,
  onRightClick: import_prop_types.default.func,
  onMouseEnter: import_prop_types.default.func,
  onMouseLeave: import_prop_types.default.func,
};
ListItem.defaultProps = {
  align: "flex-start",
  onMouseEnter: import_noop.default,
  onMouseLeave: import_noop.default,
};

// node_modules/@douyinfe/semi-ui/lib/es/list/index.js
var __rest2 = function (s, e) {
  var t = {};
  for (var p in s)
    if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
      t[p] = s[p];
  if (s != null && typeof Object.getOwnPropertySymbols === "function")
    for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
      if (
        e.indexOf(p[i]) < 0 &&
        Object.prototype.propertyIsEnumerable.call(s, p[i])
      )
        t[p[i]] = s[p[i]];
    }
  return t;
};
var prefixCls2 = cssClasses.PREFIX;
var List = class extends BaseComponent {
  constructor() {
    super(...arguments);
    this.renderEmpty = () => {
      const { emptyContent } = this.props;
      if (emptyContent) {
        return import_react3.default.createElement(
          "div",
          {
            className: `${cssClasses.PREFIX}-empty`,
            "x-semi-prop": "emptyContent",
          },
          emptyContent,
        );
      } else {
        return import_react3.default.createElement(
          LocaleConsumer,
          {
            componentName: "List",
          },
          (locale) =>
            import_react3.default.createElement(
              "div",
              {
                className: `${cssClasses.PREFIX}-empty`,
              },
              locale.emptyText,
            ),
        );
      }
    };
  }
  wrapChildren(childrenList, children) {
    const { grid } = this.props;
    if (grid) {
      const rowProps = {};
      ["align", "gutter", "justify", "type"].forEach((key) => {
        if (key in grid) {
          rowProps[key] = grid[key];
        }
      });
      return import_react3.default.createElement(
        row_default,
        Object.assign(
          {
            type: "flex",
          },
          rowProps,
        ),
        childrenList ? childrenList : null,
        children,
      );
    }
    return import_react3.default.createElement(
      "ul",
      {
        className: `${prefixCls2}-items`,
      },
      childrenList ? childrenList : null,
      children,
    );
  }
  render() {
    const _a = this.props,
      {
        style,
        className,
        header,
        loading,
        onRightClick,
        onClick,
        footer,
        layout,
        grid,
        size,
        split,
        loadMore,
        bordered,
        dataSource,
        renderItem,
        children,
      } = _a,
      rest = __rest2(_a, [
        "style",
        "className",
        "header",
        "loading",
        "onRightClick",
        "onClick",
        "footer",
        "layout",
        "grid",
        "size",
        "split",
        "loadMore",
        "bordered",
        "dataSource",
        "renderItem",
        "children",
      ]);
    const wrapperCls = (0, import_classnames2.default)(prefixCls2, className, {
      [`${prefixCls2}-flex`]: layout === "horizontal",
      [`${prefixCls2}-${size}`]: size,
      [`${prefixCls2}-grid`]: grid,
      [`${prefixCls2}-split`]: split,
      [`${prefixCls2}-bordered`]: bordered,
    });
    let childrenList;
    if (dataSource && dataSource.length) {
      childrenList = [];
      const items = renderItem
        ? dataSource.map((item, index) => renderItem(item, index))
        : [];
      import_react3.default.Children.forEach(items, (child, index) => {
        const itemKey = child.key || `list-item-${index}`;
        childrenList.push(
          import_react3.default.cloneElement(child, {
            key: itemKey,
          }),
        );
      });
    } else if (!children && !loading) {
      childrenList = this.renderEmpty();
    }
    return import_react3.default.createElement(
      "div",
      Object.assign(
        {
          className: wrapperCls,
          style,
        },
        this.getDataAttr(rest),
      ),
      header
        ? import_react3.default.createElement(
            "div",
            {
              className: `${cssClasses.PREFIX}-header`,
              "x-semi-prop": "header",
            },
            header,
          )
        : null,
      import_react3.default.createElement(
        list_context_default.Provider,
        {
          value: {
            grid,
            onRightClick,
            onClick,
          },
        },
        import_react3.default.createElement(
          spin_default,
          {
            spinning: loading,
            size: "large",
          },
          this.wrapChildren(childrenList, children),
        ),
      ),
      footer
        ? import_react3.default.createElement(
            "div",
            {
              className: `${cssClasses.PREFIX}-footer`,
              "x-semi-prop": "footer",
            },
            footer,
          )
        : null,
      loadMore ? loadMore : null,
    );
  }
};
List.Item = ListItem;
List.propTypes = {
  style: import_prop_types2.default.object,
  className: import_prop_types2.default.string,
  bordered: import_prop_types2.default.bool,
  footer: import_prop_types2.default.node,
  header: import_prop_types2.default.node,
  layout: import_prop_types2.default.oneOf(strings.LAYOUT),
  size: import_prop_types2.default.oneOf(strings.SIZE),
  split: import_prop_types2.default.bool,
  emptyContent: import_prop_types2.default.node,
  dataSource: import_prop_types2.default.array,
  renderItem: import_prop_types2.default.func,
  grid: import_prop_types2.default.object,
  loading: import_prop_types2.default.bool,
  loadMore: import_prop_types2.default.node,
  onRightClick: import_prop_types2.default.func,
  onClick: import_prop_types2.default.func,
};
List.defaultProps = {
  bordered: false,
  split: true,
  loading: false,
  layout: "vertical",
  size: "default",
  onRightClick: import_noop2.default,
  onClick: import_noop2.default,
};
var list_default = List;

export { list_default };
//# sourceMappingURL=chunk-NJG2HQR6.js.map
