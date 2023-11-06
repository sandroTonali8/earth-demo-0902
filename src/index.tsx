import ReactDOM from "react-dom/client";

import "./styles/globals.css";

import { Route, Routes } from "react-router";
import { BrowserRouter } from "react-router-dom";

import LocaleProvider from "./components/LocaleProvider";
import Home from "./pages/home";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <LocaleProvider>
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </LocaleProvider>
  </BrowserRouter>,
);
