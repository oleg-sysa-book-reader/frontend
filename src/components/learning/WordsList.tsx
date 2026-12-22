import type { Word } from "../../api/models/word";
import { useCallback, useEffect, useState } from "react";
import {
    addNewWordToLearning,
    deleteLearningWord,
    exportUserVocabulary,
    getUserVocabulary,
    importUserVocabulary
} from "../../api/ApiClient";
import { Link } from "react-router-dom";
import { NOTIFICATION_TYPES, useNotification } from "../../hooks/useNotifications";
import {
    EXCEL_IMPORT_STATUS,
    type ImportNotification
} from "../../notifications/handlers/vocabularyImportHandler";
import "./WordsList.css";
import { Download, Plus, Trash2, Upload } from "lucide-react";
import { useGlobalLoading } from "../loading/GlobalLoadingContext";

const DEFAULT_PAGE_NUMBER = 1;
const DEFAULT_PAGE_SIZE = 10;
const MAX_VISIBLE_PAGES = 5;

function getVisiblePageNumbers(pageNumber: number, totalPages: number): number[] {
    const startPage = Math.max(
        1,
        Math.min(
            pageNumber - Math.floor(MAX_VISIBLE_PAGES / 2),
            totalPages - MAX_VISIBLE_PAGES + 1
        )
    );
    const endPage = Math.min(totalPages, startPage + MAX_VISIBLE_PAGES - 1);

    return Array.from(
        { length: endPage - startPage + 1 },
        (_, index) => startPage + index
    );
}

export default function WordsList() {
    const importNotification = useNotification<ImportNotification>(NOTIFICATION_TYPES.vocabularyImport);
    const [words, setWords] = useState<Word[]>([]);
    const [pageNumber, setPageNumber] = useState(DEFAULT_PAGE_NUMBER);
    const [pageSize, setPageSize] = useState(DEFAULT_PAGE_SIZE);
    const [totalPages, setTotalPages] = useState(1);
    const [isImportOpen, setIsImportOpen] = useState(false);
    const [importFile, setImportFile] = useState<File | null>(null);
    const [isImporting, setIsImporting] = useState(false);
    const [isExporting, setIsExporting] = useState(false);
    const [isAddWordOpen, setIsAddWordOpen] = useState(false);
    const [wordToAdd, setWordToAdd] = useState("");
    const [isAddingWord, setIsAddingWord] = useState(false);
    const [addWordError, setAddWordError] = useState<string | null>(null);
    const [deletingLearningId, setDeletingLearningId] = useState<number | null>(null);
    const [deleteError, setDeleteError] = useState<string | null>(null);
    const { startLoading } = useGlobalLoading();
    const loadWords = useCallback(async () => {
        const finishLoading = startLoading();

        try {
            const response = await getUserVocabulary(pageNumber, pageSize);

            if (response.success) {
                setWords(response.data.data);
                setTotalPages(Math.max(1, response.data.totalPages));
            }
        } catch (error) {
            console.error(error);
        } finally {
            finishLoading();
        }
    }, [pageNumber, pageSize, startLoading]);

    useEffect(() => {
        void loadWords();
    }, [loadWords]);

    useEffect(() => {
        if (!importNotification?.status) {
            return;
        }

        const status = Number(importNotification.status);
        if (status === EXCEL_IMPORT_STATUS.success || status === EXCEL_IMPORT_STATUS.error) {
            void loadWords();
        }
    }, [importNotification, loadWords]);

    const handlePageSizeChange = (event: React.ChangeEvent<HTMLSelectElement>) => {
        setPageSize(Number(event.target.value));
        setPageNumber(DEFAULT_PAGE_NUMBER);
    };

    const handleExport = async () => {
        try {
            setIsExporting(true);
            await exportUserVocabulary();
        } catch (error) {
            console.error(error);
        } finally {
            setIsExporting(false);
        }
    };

    const handleImportOpen = () => {
        setIsImportOpen(true);
        setImportFile(null);
    };

    const handleImportClose = () => {
        if (isImporting) {
            return;
        }

        setIsImportOpen(false);
        setImportFile(null);
    };

    const handleImportSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (!importFile) {
            return;
        }

        try {
            setIsImporting(true);
            await importUserVocabulary(importFile);
            setIsImportOpen(false);
            setImportFile(null);
            await loadWords();
        } catch (error) {
            console.error(error);
        } finally {
            setIsImporting(false);
        }
    };

    const handleAddWordOpen = () => {
        setIsAddWordOpen(true);
        setWordToAdd("");
        setAddWordError(null);
    };

    const handleAddWordClose = () => {
        if (isAddingWord) {
            return;
        }

        setIsAddWordOpen(false);
        setWordToAdd("");
        setAddWordError(null);
    };

    const handleAddWordSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const value = wordToAdd.trim();

        if (!value) {
            setAddWordError("Enter a word.");
            return;
        }

        try {
            setIsAddingWord(true);
            setAddWordError(null);
            await addNewWordToLearning(value);
            setIsAddWordOpen(false);
            setWordToAdd("");
            await loadWords();
        } catch (error) {
            setAddWordError(
                error instanceof Error ? error.message : "Failed to add word."
            );
        } finally {
            setIsAddingWord(false);
        }
    };

    const handleDeleteLearningWord = async (learningId: number) => {
        const finishLoading = startLoading();
        setDeletingLearningId(learningId);
        setDeleteError(null);

        try {
            const response = await deleteLearningWord(learningId);

            if (!response.success) {
                throw new Error(response.errorMessage || "Failed to delete learning word.");
            }

            await loadWords();
        } catch (error) {
            setDeleteError(
                error instanceof Error
                    ? error.message
                    : "Failed to delete learning word."
            );
        } finally {
            setDeletingLearningId(null);
            finishLoading();
        }
    };

    return (
        <div className="words-list">
            <div className="words-toolbar">
                <div className="words-toolbar-group">
                    <button title="Add word" onClick={handleAddWordOpen}>
                        <Plus size={18} />
                    </button>

                    <button title="Import" onClick={handleImportOpen}>
                        <Upload size={18} />
                    </button>

                    <button title="Export" onClick={handleExport} disabled={isExporting}>
                        <Download size={18} />
                    </button>
                </div>
            </div>
            <div className="words-grid">
                <div className="grid-header">Word</div>
                <div className="grid-header">Translation</div>
                <div className="grid-header">Example</div>
                <div className="grid-header">Example translation</div>
                <div className="grid-header grid-header-actions">Actions</div>

                {words.map((word, index) => (
                    <div
                        className={`word-row ${index % 2 === 0 ? "even" : "odd"}`}
                        key={word.learningId}
                        data-learning-id={word.learningId}
                    >
                        <Link
                            to={`/dashboard/words/${word.learningId}`}
                            className="word-row-link"
                        >
                            <div>{word.source}</div>
                            <div>{word.translation}</div>
                            <div>{word.example}</div>
                            <div>{word.exampleTranslation}</div>
                        </Link>
                        <button
                            type="button"
                            className="word-row-delete"
                            onClick={() => handleDeleteLearningWord(word.learningId)}
                            disabled={deletingLearningId === word.learningId}
                            aria-label={`Delete ${word.source}`}
                            title={`Delete ${word.source}`}
                        >
                            <Trash2 size={18} />
                        </button>
                    </div>
                ))}
            </div>
            {deleteError && (
                <p className="words-delete-error" role="alert">{deleteError}</p>
            )}
            <div className="pagination">
                <div className="page-buttons">
                    <button
                        onClick={() => setPageNumber((currentPage) => Math.max(1, currentPage - 1))}
                        disabled={pageNumber === 1}
                        aria-label="Previous page"
                    >
                        ←
                    </button>

                    {getVisiblePageNumbers(pageNumber, totalPages).map((page) => (
                        <button
                            key={page}
                            className={page === pageNumber ? "active" : ""}
                            onClick={() => setPageNumber(page)}
                        >
                            {page}
                        </button>
                    ))}

                    <button
                        onClick={() => setPageNumber((currentPage) => Math.min(totalPages, currentPage + 1))}
                        disabled={pageNumber >= totalPages}
                        aria-label="Next page"
                    >
                        →
                    </button>
                </div>
                <div className="page-size">
                    <label htmlFor="pageSize">Page size:</label>
                    <select id="pageSize" value={pageSize} onChange={handlePageSizeChange}>
                        <option value={10}>10</option>
                        <option value={20}>20</option>
                        <option value={50}>50</option>
                    </select>
                </div>
            </div>

            {isImportOpen && (
                <div className="import-modal-overlay" onClick={handleImportClose}>
                    <div className="import-modal" onClick={(event) => event.stopPropagation()}>
                        <div className="import-modal-header">
                            <h3>Import vocabulary</h3>
                            <button type="button" className="import-modal-close" onClick={handleImportClose}>
                                ×
                            </button>
                        </div>

                        <form onSubmit={handleImportSubmit} className="import-modal-form">
                            <label htmlFor="importVocabularyFile">Choose file</label>
                            <input
                                id="importVocabularyFile"
                                type="file"
                                onChange={(event) => setImportFile(event.target.files?.[0] ?? null)}
                            />

                            <div className="import-modal-actions">
                                <button type="button" onClick={handleImportClose} disabled={isImporting}>
                                    Cancel
                                </button>
                                <button type="submit" disabled={!importFile || isImporting}>
                                    {isImporting ? "Sending..." : "Send"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {isAddWordOpen && (
                <div className="import-modal-overlay" onClick={handleAddWordClose}>
                    <div className="import-modal" onClick={(event) => event.stopPropagation()}>
                        <div className="import-modal-header">
                            <h3>Add word to learning</h3>
                            <button
                                type="button"
                                className="import-modal-close"
                                onClick={handleAddWordClose}
                            >
                                ×
                            </button>
                        </div>

                        <form onSubmit={handleAddWordSubmit} className="import-modal-form">
                            <label htmlFor="wordToAdd">Word</label>
                            <input
                                id="wordToAdd"
                                type="text"
                                value={wordToAdd}
                                onChange={(event) => setWordToAdd(event.target.value)}
                                autoFocus
                            />

                            {addWordError && (
                                <p className="import-modal-error" role="alert">{addWordError}</p>
                            )}

                            <div className="import-modal-actions">
                                <button
                                    type="button"
                                    onClick={handleAddWordClose}
                                    disabled={isAddingWord}
                                >
                                    Cancel
                                </button>
                                <button type="submit" disabled={!wordToAdd.trim() || isAddingWord}>
                                    {isAddingWord ? "Adding..." : "Add"}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}


