import { useEffect, useState } from "react";
import {
    clearExcelImportCorrelationId,
    EXCEL_IMPORT_FAILED_EVENT,
    EXCEL_IMPORT_REQUESTED_EVENT,
    getExcelImportCorrelationId
} from "../api/excelImport";
import { getLearningDataGenerationStatus } from "../api/ApiClient";
import { NOTIFICATION_TYPES, useNotification } from "../hooks/useNotifications";
import {
    EXCEL_IMPORT_STATUS,
    type ImportNotification
} from "./handlers/vocabularyImportHandler";
import "./ExcelImportStatus.css";

export default function ExcelImportStatus() {
    const [isVisible, setIsVisible] = useState(false);
    const notification =
        useNotification<ImportNotification>(NOTIFICATION_TYPES.vocabularyImport);

    useEffect(() => {
        const handleRequested = () => setIsVisible(true);
        const handleFailed = () => {
            clearExcelImportCorrelationId();
            setIsVisible(false);
        };

        window.addEventListener(EXCEL_IMPORT_REQUESTED_EVENT, handleRequested);
        window.addEventListener(EXCEL_IMPORT_FAILED_EVENT, handleFailed);

        return () => {
            window.removeEventListener(EXCEL_IMPORT_REQUESTED_EVENT, handleRequested);
            window.removeEventListener(EXCEL_IMPORT_FAILED_EVENT, handleFailed);
        };
    }, []);

    useEffect(() => {
        const correlationId = getExcelImportCorrelationId();
        if (!correlationId) {
            return;
        }

        let isCurrent = true;

        void getLearningDataGenerationStatus(correlationId)
            .then(response => {
                if (!isCurrent) {
                    return;
                }

                if (!response.success) {
                    clearExcelImportCorrelationId();
                    setIsVisible(false);
                    return;
                }

                const isActive = response.data.active ?? response.data.isActive;
                if (typeof isActive !== "boolean") {
                    clearExcelImportCorrelationId();
                    setIsVisible(false);
                    return;
                }

                setIsVisible(isActive);
                if (!isActive) {
                    clearExcelImportCorrelationId();
                }
            })
            .catch(error => {
                if (isCurrent) {
                    console.error("Failed to load Excel import status:", error);
                    clearExcelImportCorrelationId();
                    setIsVisible(false);
                }
            });

        return () => {
            isCurrent = false;
        };
    }, []);

    useEffect(() => {
        const status = Number(notification?.status);
        if (
            status === EXCEL_IMPORT_STATUS.success
            || status === EXCEL_IMPORT_STATUS.error
        ) {
            clearExcelImportCorrelationId();
            setIsVisible(false);
        }
    }, [notification]);

    if (!isVisible) {
        return null;
    }

    return (
        <aside className="excel-import-status" role="status">
            <span className="excel-import-spinner" aria-hidden="true" />
            <span>Importing vocabulary...</span>
        </aside>
    );
}
