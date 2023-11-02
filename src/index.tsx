import ReactDOM from "react-dom/client";

import "./styles/globals.css";

import LocaleProvider from "./components/LocaleProvider";
import { LayerHook } from "./hooks/use-layer";
import { ViewerHook } from "./hooks/use-viewer";
import Home from "./pages/home";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <LocaleProvider>
    <LayerHook.Provider>
      <ViewerHook.Provider>
        <Home />
      </ViewerHook.Provider>
    </LayerHook.Provider>
  </LocaleProvider>,
);
