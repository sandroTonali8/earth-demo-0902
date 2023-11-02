import { useState } from "react";

import createGlobalHook from "./create-global-hook";

const useGlobalStates = () => {
  const [album, setAlbum] = useState<{
    id: string;
    layers: API.Layer[];
  }>({
    id: "",
    layers: [],
  });

  return {
    album,
    setAlbum,
  };
};

const GlobalStatesHook = createGlobalHook(useGlobalStates);

export default GlobalStatesHook;
