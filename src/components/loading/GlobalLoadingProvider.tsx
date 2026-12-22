import {
    useCallback,
    useMemo,
    useState,
    type ReactNode
} from "react";
import { GlobalLoadingContext } from "./GlobalLoadingContext";
import "./GlobalLoading.css";

export default function GlobalLoadingProvider({ children }: { children: ReactNode }) {
    const [pendingRequests, setPendingRequests] = useState(0);

    const startLoading = useCallback(() => {
        setPendingRequests((current) => current + 1);
        let isActive = true;

        return () => {
            if (!isActive) {
                return;
            }

            isActive = false;
            setPendingRequests((current) => Math.max(0, current - 1));
        };
    }, []);

    const value = useMemo(
        () => ({ startLoading }),
        [startLoading]
    );

    return (
        <GlobalLoadingContext.Provider value={value}>
            {children}
            {pendingRequests > 0 && (
                <div className="global-loading-overlay" role="status" aria-live="polite">
                    <div className="global-loading-spinner" aria-hidden="true" />
                    <span className="global-loading-label">Loading...</span>
                </div>
            )}
        </GlobalLoadingContext.Provider>
    );
}
