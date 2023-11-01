import ReactDOM from "react-dom/client";

import "./styles/globals.css";

import LocaleProvider from "./components/LocaleProvider";
import Home from "./pages/home";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <LocaleProvider>
    <Home />
  </LocaleProvider>,
);
