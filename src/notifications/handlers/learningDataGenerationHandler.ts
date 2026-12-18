import {
    BACKEND_EVENT_TYPES,
    NOTIFICATION_TYPES,
    type NotificationHandler
} from "../types";

export interface LearningDataGenerationNotification {
    payload: Record<string, unknown>;
    receivedAt: number;
}

export const learningDataGenerationHandler: NotificationHandler<
    LearningDataGenerationNotification
> = {
    type: NOTIFICATION_TYPES.learningDataGeneration,
    eventTypes: [BACKEND_EVENT_TYPES.learningDataGenerationNotification],
    handle: payload => ({
        payload,
        receivedAt: Date.now()
    })
};
