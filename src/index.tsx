import ReactDOM from "react-dom/client";

import "./styles/globals.css";

import LocaleProvider from "./components/LocaleProvider";
import { DataSetHook } from "./hooks/use-dataset";
import { LayerHook } from "./hooks/use-layer";
import { ViewerHook } from "./hooks/use-viewer";
import Home from "./pages/home";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <LocaleProvider>
    <LayerHook.Provider>
      <DataSetHook.Provider>
        <ViewerHook.Provider>
          <Home />
        </ViewerHook.Provider>
      </DataSetHook.Provider>
    </LayerHook.Provider>
  </LocaleProvider>,
);
