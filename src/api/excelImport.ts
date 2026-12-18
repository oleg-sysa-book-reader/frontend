export const EXCEL_IMPORT_REQUESTED_EVENT = "excel-import-requested";
export const EXCEL_IMPORT_FAILED_EVENT = "excel-import-failed";
export const EXCEL_IMPORT_CORRELATION_ID_KEY =
    "excel-import-correlation-id";

export function notifyExcelImportRequested(): void {
    window.dispatchEvent(new Event(EXCEL_IMPORT_REQUESTED_EVENT));
}

export function notifyExcelImportFailed(): void {
    window.dispatchEvent(new Event(EXCEL_IMPORT_FAILED_EVENT));
}

export function saveExcelImportCorrelationId(correlationId: string): void {
    window.localStorage.setItem(
        EXCEL_IMPORT_CORRELATION_ID_KEY,
        correlationId
    );
}

export function getExcelImportCorrelationId(): string | null {
    return window.localStorage.getItem(EXCEL_IMPORT_CORRELATION_ID_KEY);
}

export function clearExcelImportCorrelationId(): void {
    window.localStorage.removeItem(EXCEL_IMPORT_CORRELATION_ID_KEY);
}
