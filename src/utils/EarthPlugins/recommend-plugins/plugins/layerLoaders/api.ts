import type { LayerLoaders } from ".";

declare module "@/utils/dde-earth" {
  namespace LayerManager {
    interface Loaders extends LayerLoaders.Loaders {}
  }
}
