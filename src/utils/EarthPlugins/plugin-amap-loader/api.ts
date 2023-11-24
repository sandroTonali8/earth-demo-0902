import type { AmapLayerLoader } from "./AmapLayerLoader";

declare module "../../dde-earth" {
  namespace LayerManager {
    interface Loaders extends AmapLayerLoader.Loaders {}
  }
}
