import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
    getLearningModeWord,
    getWordLearningDetails
} from "../../api/ApiClient";
import type { WordLearningDetails } from "../../api/models/word";
import "./WordDetailsPage.css";
import { useGlobalLoading } from "../loading/GlobalLoadingContext";

interface WordDetailsPageProps {
    learningMode?: boolean;
}

export default function WordDetailsPage({ learningMode = false }: WordDetailsPageProps) {
    const { learningId: learningIdParam } = useParams();
    const learningId = learningIdParam === undefined ? null : Number(learningIdParam);
    const [details, setDetails] = useState<WordLearningDetails | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [wordIndex, setWordIndex] = useState(0);
    const [wordCount, setWordCount] = useState<number | null>(null);
    const [pronunciationError, setPronunciationError] = useState<string | null>(null);
    const { startLoading } = useGlobalLoading();

    useEffect(() => {
        let isCurrent = true;
        setDetails(null);
        setError(null);
        setIsLoading(true);
        setPronunciationError(null);
        const finishLoading = startLoading();

        const request = learningMode && learningId === null
            ? getLearningModeWord(wordIndex)
            : learningId !== null && Number.isInteger(learningId) && learningId > 0
                ? getWordLearningDetails(learningId)
                : null;

        if (!request) {
            setError("Invalid word learning ID.");
            setIsLoading(false);
            finishLoading();
            return () => {
                isCurrent = false;
            };
        }

        void request
            .then((response) => {
                if (!isCurrent) {
                    return;
                }

                if (!response.success) {
                    setError(response.errorMessage || "Failed to load word details.");
                    return;
                }

                if ("model" in response.data) {
                    setDetails(response.data.model);
                    setWordCount(response.data.count);
                } else {
                    setDetails(response.data);
                }
            })
            .catch((requestError: unknown) => {
                if (isCurrent) {
                    setError(
                        requestError instanceof Error
                            ? requestError.message
                            : "Failed to load word details."
                    );
                }
            })
            .finally(() => {
                if (isCurrent) {
                    setIsLoading(false);
                }
                finishLoading();
            });

        return () => {
            isCurrent = false;
            finishLoading();
            if (learningMode && "speechSynthesis" in window) {
                window.speechSynthesis.cancel();
            }
        };
    }, [learningId, learningMode, startLoading, wordIndex]);

    const handlePronunciation = () => {
        if (!details || !("speechSynthesis" in window) || typeof SpeechSynthesisUtterance === "undefined") {
            setPronunciationError("Speech synthesis is not supported by this browser.");
            return;
        }

        setPronunciationError(null);
        window.speechSynthesis.cancel();

        const utterance = new SpeechSynthesisUtterance(details.source);
        utterance.lang = "en-US";
        utterance.onerror = () => {
            setPronunciationError("Failed to pronounce this word.");
        };
        window.speechSynthesis.speak(utterance);
    };

    return (
        <section className="word-details">
            <div className="word-details-content">
                <Link className="word-details-back" to="/dashboard/words">
                    &larr; Back to words
                </Link>

                {error && <p className="word-details-message" role="alert">{error}</p>}
                {!error && isLoading && (
                    <p className="word-details-message" role="status">Loading word details...</p>
                )}

                {details && (
                    <>
                        <div className="word-details-heading">
                            <h1 className="word-details-title">{details.source}</h1>
                            {learningMode && (
                                <button
                                    type="button"
                                    className="word-details-pronunciation"
                                    onClick={handlePronunciation}
                                    aria-label={`Pronounce ${details.source}`}
                                >
                                    Pronounce
                                </button>
                            )}
                        </div>
                        {pronunciationError && (
                            <p className="word-details-message" role="alert">{pronunciationError}</p>
                        )}
                        {details.meanings.length === 0 ? (
                            <p className="word-details-message">No meanings found.</p>
                        ) : (
                            <div className="word-meanings">
                                {details.meanings.map((meaning) => (
                                    <article className="word-meaning" key={meaning.id}>
                                        <h2>{meaning.wordTranslation}</h2>
                                        <p className="word-part-of-speech">{meaning.partOfSpeech}</p>

                                        {meaning.examples.length > 0 && (
                                            <section className="word-detail-section">
                                                <h3>Examples</h3>
                                                <ul>
                                                    {meaning.examples.map((example) => (
                                                        <li key={example.id}>
                                                            <span>{example.source}</span>
                                                            <span>{example.translation}</span>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </section>
                                        )}

                                        {meaning.synonyms.length > 0 && (
                                            <section className="word-detail-section">
                                                <h3>Synonyms</h3>
                                                <ul>
                                                    {meaning.synonyms.map((synonym) => (
                                                        <li key={synonym.id}>
                                                            <span>{synonym.source}</span>
                                                            <span>{synonym.synonymTranslation}</span>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </section>
                                        )}
                                    </article>
                                ))}
                            </div>
                        )}
                    </>
                )}
            </div>

            {learningMode && (
                <nav className="word-details-pagination" aria-label="Learning mode pagination">
                    <button
                        type="button"
                        onClick={() => setWordIndex((currentIndex) => Math.max(0, currentIndex - 1))}
                        disabled={wordIndex === 0}
                    >
                        Previous
                    </button>
                    <span>
                        Word {wordIndex + 1}
                        {wordCount !== null && ` of ${wordCount}`}
                    </span>
                    <button
                        type="button"
                        onClick={() => setWordIndex((currentIndex) => currentIndex + 1)}
                        disabled={wordCount === null || wordIndex >= wordCount - 1}
                    >
                        Next
                    </button>
                </nav>
            )}
        </section>
    );
}
