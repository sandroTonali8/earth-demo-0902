import { BasePlugin } from "@/utils/dde-earth";

import type { Earth } from "@/utils/dde-earth";

export class TerrainManager extends BasePlugin {
  name = "TerrainManager";

  init(earth: Earth) {
    this._init(earth);
    return this;
  }
}
