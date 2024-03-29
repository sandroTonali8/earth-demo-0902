import { MapObjs } from "@/globals/earth";

/**
 * 生成快照
 * @param container html节点
 * @param options 快照配置
 * @returns 返回图片的二进制数据
 */
export const canvasToDataURL = async (
  container: HTMLElement | null,
  type: "jpg" | "png",
  options?: {
    width: number;
  },
) => {
  if (container === null) return;

  // html2canvas配置项
  const ops = {
    useCORS: true,
  };
  // render()函数必须,否则导出图片一片黑
  renderAllViewer();
  const html2canvas = (await import("html2canvas")).default;
  return html2canvas(container, {
    ...ops,
  }).then((canvas) => {
    stopRenderAllViewer();
    if (options) {
      // 获取canvas的实际宽高
      const canvasRealWidth = canvas.width;
      const canvasRealHeight = canvas.height;

      // 设置你希望的宽高
      const desiredWidth = options.width;
      const desiredHeight = (canvasRealHeight / canvasRealWidth) * desiredWidth;

      // 创建一个临时canvas，其宽高设置为你希望的尺寸
      const tempCanvas = document.createElement("canvas");
      tempCanvas.width = desiredWidth;
      tempCanvas.height = desiredHeight;

      // 在临时canvas上以你希望的尺寸绘制原canvas的内容，实现缩放
      const ctx = tempCanvas.getContext("2d");
      if (ctx) {
        ctx.drawImage(
          canvas,
          0,
          0,
          canvasRealWidth,
          canvasRealHeight,
          0,
          0,
          desiredWidth,
          desiredHeight,
        );
        return tempCanvas.toDataURL(`image/${type}`);
      }
    }

    return canvas.toDataURL(`image/${type}`);
  });
};

function renderAllViewer() {
  [...MapObjs.values()].map((item) => {
    item.viewer.scene.maximumRenderTimeChange = 0;
    item.viewer.render();
  });
}

function stopRenderAllViewer() {
  [...MapObjs.values()].map((item) => {
    item.viewer.scene.maximumRenderTimeChange = Infinity;
  });
}
