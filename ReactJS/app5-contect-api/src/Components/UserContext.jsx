import { createContext } from "react";

const userContext = createContext();

export const ContextProvider = userContext.Provider;
export const ContextConsumer = userContext.Consumer;