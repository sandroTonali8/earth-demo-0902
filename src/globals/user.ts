import { atom } from "jotai";

interface Payload {
  userApiKey: string;
  accountName: string;
  displayName: string;
  mobile: string;
  userId: string;
}

interface User {
  address?: string;
  addressCode?: any;
  avatar?: string;
  cityCode?: string;
  countryCode?: string;
  createDate?: string;
  id?: number;
  intro?: string;
  name?: string;
  outUserId?: string;
  payload?: Payload;
  phone?: any;
  subjectNameList?: string[];
  subjects?: string;
  tagNameList?: string[];
  tags?: string;
  type?: number;
  university?: string;
  universityName?: string;
  username?: any;
}

export const userAtom = atom<User>({});
