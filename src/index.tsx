import ReactDOM from "react-dom/client";

import "./styles/globals.css";

import { Route, Routes } from "react-router";
import { BrowserRouter } from "react-router-dom";

import LocaleProvider from "./components/LocaleProvider";
import { DataSetHook } from "./hooks/use-dataset";
import { LayerHook } from "./hooks/use-layer";
import { ViewerHook } from "./hooks/use-viewer";
import Home from "./pages/home";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <LocaleProvider>
      <LayerHook.Provider>
        <DataSetHook.Provider>
          <ViewerHook.Provider>
            <Routes>
              <Route path="/" element={<Home />} />
            </Routes>
          </ViewerHook.Provider>
        </DataSetHook.Provider>
      </LayerHook.Provider>
    </LocaleProvider>
  </BrowserRouter>,
);
