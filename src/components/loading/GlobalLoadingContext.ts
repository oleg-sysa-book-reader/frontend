import { createContext, useContext } from "react";

interface GlobalLoadingContextValue {
    startLoading: () => () => void;
}

export const GlobalLoadingContext = createContext<GlobalLoadingContextValue | null>(null);

export function useGlobalLoading() {
    const context = useContext(GlobalLoadingContext);

    if (!context) {
        throw new Error("useGlobalLoading must be used within GlobalLoadingProvider.");
    }

    return context;
}
