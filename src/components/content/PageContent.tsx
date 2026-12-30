import { useCallback, useEffect, useState } from "react";

import {
    getPageContent,
    getWordTranslation,
    getSentenceTranslation,
    addWordToLearning
} from "../../api/ApiClient";
import { setLastReadBookId } from "../../api/lastReadBook";

import "./styles.css";

interface PageContent {
    bookId: number;
    onLoadingChange: (loading: boolean) => void;
}


export default function PageContent({ bookId, onLoadingChange }: PageContent) {
    const [content, setContent] = useState("");
    const [page, setPage] = useState(1);
    const [hasNextPage, setHasNextPage] = useState(true);
    const [loading, setLoading] = useState(false);
    const [sentenceTranslation, setSentenceTranslation] = useState<{
        original: string;
        text: string;
    } | null>(null);

    const [popup, setPopup] = useState<{
        text: string | string[];
        word?: string;
        x: number;
        y: number;
    } | null>(null);

    const loadPage = useCallback(async (
        pageNumber: number,
        useBookmark: boolean
    ) => {
        try {
            setLoading(true);
            setSentenceTranslation(null);
            onLoadingChange(true);
            const result = await getPageContent(
                bookId,
                pageNumber,
                useBookmark
            );

            setPage(result.data.currentPageNumber);
            setHasNextPage(!result.data.isLastPage);
            setContent(result.data.content);
            setLastReadBookId(bookId);
        }
        finally {
            setLoading(false);
            onLoadingChange(false);
        }
    }, [bookId, onLoadingChange]);

    useEffect(() => {
        void loadPage(page, true);
    }, [loadPage, page]);

    const handleNext = async () => {
        if (hasNextPage) {
            await loadPage(page + 1, false);
            return;
        }
    };

    const handlePrevious = async () => {
        if (page > 1) {
            await loadPage(page - 1, false);
        }
    };

    const handleClick = (e: React.MouseEvent<HTMLDivElement>) => {
        const target = e.target as HTMLElement;

        const word = target.closest("[data-word-id]");

        if (word) {
            e.stopPropagation();
            const loadWordTranslation = async () => {
                const sentenceContainer =
                    word.closest<HTMLElement>(".sentence");
                const context =
                    sentenceContainer
                        ?.querySelector(".sentence-text")
                        ?.textContent
                        ?.trim() || "";

                const result = await getWordTranslation(
                    word.textContent || "",
                    context
                );

                const rect = word.getBoundingClientRect();

                setPopup({
                    text: result.data,
                    word: word.textContent,
                    x: rect.left + rect.width / 2,
                    y: rect.top - 10
                });
            };

            loadWordTranslation();

            return;
        }

        const button = target.closest<HTMLButtonElement>(".translate-button");

        if (button) {
            e.stopPropagation();
            const loadSentenceTranslation = async () => {
                if (button.disabled) {
                    return;
                }

                const sentenceContainer =
                    target.closest<HTMLElement>(".sentence");

                if (!sentenceContainer) {
                    return;
                }

                const sentence =
                    sentenceContainer
                        .querySelector(".sentence-text")
                        ?.textContent
                        ?.trim();

                if (!sentence) {
                    return;
                }

                const originalContent = button.innerHTML;
                button.disabled = true;
                button.classList.add("is-loading");
                button.setAttribute("aria-busy", "true");
                button.innerHTML = '<span class="translate-button-spinner" aria-hidden="true"></span>';

                try {
                    const result = await getSentenceTranslation(sentence);
                    setSentenceTranslation({
                        original: sentence,
                        text: result.data
                    });
                } catch (error) {
                    console.error("Failed to translate sentence:", error);
                } finally {
                    button.innerHTML = originalContent;
                    button.classList.remove("is-loading");
                    button.removeAttribute("aria-busy");
                    button.disabled = false;
                }
            };

            loadSentenceTranslation();
        }
    };

    const handleLearnWord = async (
        e: React.MouseEvent<HTMLButtonElement>
    ) => {
        e.stopPropagation();
        if (!popup?.word) {
            return;
        }

        try {
            await addWordToLearning(popup.word);
            setPopup(null);
        }
        catch (error) {
            console.error("Failed to add word to learning:", error);
        }
    };

    return (
        <div
            className={`reader ${sentenceTranslation ? "has-sentence-translation" : ""}`}
            onClick={() => setPopup(null)}
        >
            {sentenceTranslation && (
                <div
                    className="sentence-translation-block"
                    role="status"
                    onClick={(e) => e.stopPropagation()}
                >
                    <button
                        type="button"
                        className="sentence-translation-close"
                        aria-label="Close sentence translation"
                        onClick={() => setSentenceTranslation(null)}
                    >
                        &times;
                    </button>
                    <div className="sentence-translation-label">
                        Sentence translation
                    </div>
                    <div className="sentence-translation-original">
                        {sentenceTranslation.original}
                    </div>
                    <div className="sentence-translation-text">
                        {sentenceTranslation.text}
                    </div>
                </div>
            )}
            <div
                className={`reader-page ${loading ? "loading" : ""}`}
                onClick={() => setPopup(null)}
            >
                <div
                    className="reader-content"
                    onClick={handleClick}
                >
                    <div
                        className="reader-text"
                        dangerouslySetInnerHTML={{ __html: content }}
                    />
                </div>

                <div className="reader-pagination">
                    <button
                        disabled={page === 1 || loading}
                        onClick={handlePrevious}
                        aria-label="Previous page"
                    >
                        ←
                    </button>

                    <span>
                        Page {page}
                    </span>

                    <button
                        disabled={(!hasNextPage) || loading}
                        onClick={handleNext}
                        aria-label="Next page"
                    >
                        →
                    </button>
                </div>
            </div>

            {popup && (
                <div
                    className="translation-popup"
                    style={{
                        left: popup.x,
                        top: popup.y
                    }}
                    onClick={(e) => e.stopPropagation()}
                >
                    {Array.isArray(popup.text) ? (
                        <div className="translation-options">
                            {popup.text.map((translation, index) => (
                                <span
                                    key={`${translation}-${index}`}
                                    className={index === 0 ? "primary-translation" : undefined}
                                >
                                    {translation}
                                </span>
                            ))}
                        </div>
                    ) : (
                        <span>{popup.text}</span>
                    )}

                    {popup.word && (
                        <button
                            className="learn-word-button"
                            onClick={handleLearnWord}
                        >
                            +
                        </button>
                    )}
                </div>
            )}
        </div>
    )
}