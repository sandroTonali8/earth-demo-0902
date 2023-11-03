import { createContext } from "react";

const IntlContext = createContext<IntlConfig | undefined>(undefined);

export default IntlContext;
