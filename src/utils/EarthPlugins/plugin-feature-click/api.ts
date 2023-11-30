import { Earth } from "@/utils/dde-earth";

declare module "@/utils/dde-earth" {
  namespace Earth {
    interface Events {
      FEATURE_CLICK: [
        reslt: {
          feature: any;
          position?: number[];
          properties: any;
          [key: string]: any;
        },
      ];
    }
  }
}
