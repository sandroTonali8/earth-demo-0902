import ReactDOM from "react-dom/client";
import { Route, Routes } from "react-router";
import { BrowserRouter } from "react-router-dom";

import "./styles/globals.css";

import LocaleProvider from "./components/LocaleProvider";
import Home from "./pages/home";
import NewHome from "./pages/new";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <LocaleProvider>
      <Routes>
        <Route path="/" element={<NewHome />} />
        <Route path="/old" element={<Home />} />
      </Routes>
    </LocaleProvider>
  </BrowserRouter>,
);
