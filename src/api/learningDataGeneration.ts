export const LEARNING_DATA_GENERATION_CORRELATION_ID_KEY =
    "learning-data-generation-correlation-id";

export const LEARNING_DATA_GENERATION_REQUESTED_EVENT =
    "learning-data-generation-requested";

export const LEARNING_DATA_GENERATION_FAILED_EVENT =
    "learning-data-generation-failed";

export function notifyLearningDataGenerationRequested(): void {
    window.dispatchEvent(new Event(LEARNING_DATA_GENERATION_REQUESTED_EVENT));
}

export function notifyLearningDataGenerationFailed(): void {
    window.dispatchEvent(new Event(LEARNING_DATA_GENERATION_FAILED_EVENT));
}

export function saveLearningDataGenerationCorrelationId(correlationId: string): void {
    window.localStorage.setItem(
        LEARNING_DATA_GENERATION_CORRELATION_ID_KEY,
        correlationId
    );
}

export function getLearningDataGenerationCorrelationId(): string | null {
    return window.localStorage.getItem(
        LEARNING_DATA_GENERATION_CORRELATION_ID_KEY
    );
}

export function clearLearningDataGenerationCorrelationId(): void {
    window.localStorage.removeItem(
        LEARNING_DATA_GENERATION_CORRELATION_ID_KEY
    );
}
