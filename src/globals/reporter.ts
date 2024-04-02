import { atom } from "jotai";

interface ReproterType {
  updateUser: (userId: string) => void;
  init: (initOkEvent?: () => void) => void;
  sendClkEvent: (
    type: "clk" | "search" | "download",
    functionId: string,
    utlogMap?: { [key: string]: any },
    sendOkEvent?: () => void,
  ) => void;
  sendPageOpenEvent: (preUrl: string, sendOkEvent: () => void) => void;
  destroy: () => void;
}

export const reporterAtom = atom<ReproterType | null>(null);
