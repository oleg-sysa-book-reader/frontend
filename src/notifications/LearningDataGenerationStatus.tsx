import { useEffect, useState } from "react";
import {
    clearLearningDataGenerationCorrelationId,
    getLearningDataGenerationCorrelationId,
    LEARNING_DATA_GENERATION_FAILED_EVENT,
    LEARNING_DATA_GENERATION_REQUESTED_EVENT
} from "../api/learningDataGeneration";
import { getLearningDataGenerationStatus } from "../api/ApiClient";
import { NOTIFICATION_TYPES, useNotification } from "../hooks/useNotifications";
import type { LearningDataGenerationNotification } from "./handlers/learningDataGenerationHandler";
import "./LearningDataGenerationStatus.css";

export default function LearningDataGenerationStatus() {
    const [isVisible, setIsVisible] = useState(false);
    const generationNotification =
        useNotification<LearningDataGenerationNotification>(
            NOTIFICATION_TYPES.learningDataGeneration
        );

    useEffect(() => {
        const handleRequested = () => setIsVisible(true);
        const handleFailed = () => setIsVisible(false);
        window.addEventListener(
            LEARNING_DATA_GENERATION_REQUESTED_EVENT,
            handleRequested
        );
        window.addEventListener(
            LEARNING_DATA_GENERATION_FAILED_EVENT,
            handleFailed
        );

        return () => {
            window.removeEventListener(
                LEARNING_DATA_GENERATION_REQUESTED_EVENT,
                handleRequested
            );
            window.removeEventListener(
                LEARNING_DATA_GENERATION_FAILED_EVENT,
                handleFailed
            );
        };
    }, []);

    useEffect(() => {
        if (!generationNotification) {
            return;
        }

        clearLearningDataGenerationCorrelationId();
        setIsVisible(false);
    }, [generationNotification]);

    useEffect(() => {
        const correlationId = getLearningDataGenerationCorrelationId();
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
                    clearLearningDataGenerationCorrelationId();
                    setIsVisible(false);
                    return;
                }

                const isActive = response.data.active ?? response.data.isActive;
                if (typeof isActive !== "boolean") {
                    clearLearningDataGenerationCorrelationId();
                    setIsVisible(false);
                    return;
                }

                setIsVisible(isActive);
                if (!isActive) {
                    clearLearningDataGenerationCorrelationId();
                }
            })
            .catch(error => {
                if (isCurrent) {
                    console.error("Failed to load learning data generation status:", error);
                    setIsVisible(false);
                }
            });

        return () => {
            isCurrent = false;
        };
    }, []);

    if (!isVisible) {
        return null;
    }

    return (
        <aside className="learning-data-generation-status" role="status">
            <span className="learning-data-generation-spinner" aria-hidden="true" />
            <span>Generating learning data...</span>
        </aside>
    );
}
