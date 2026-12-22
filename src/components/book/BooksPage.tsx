import { useCallback, useEffect, useState } from "react";
import { getAllUserBooks } from "../../api/ApiClient";
import type { BookModel } from "../../api/models/book";
import { NOTIFICATION_TYPES, useNotification } from "../../hooks/useNotifications";
import "./BooksPage.css";
import AddBookModal from "./AddBookModal";
import BookCard from "./BookCard";
import { useGlobalLoading } from "../loading/GlobalLoadingContext";

export default function BooksPage() {
    const [books, setBooks] = useState<BookModel[]>([]);
    const [isAddBookModalOpen, setIsAddBookModalOpen] = useState(false);
    const bookStatuses = useNotification<Record<number, number>>(NOTIFICATION_TYPES.bookStatus) ?? {};
    const { startLoading } = useGlobalLoading();
    const loadBooks = useCallback(async () => {
        const finishLoading = startLoading();

        try {
            const response = await getAllUserBooks();

            if (response.success) {
                setBooks(response.data);
            }
        } catch (error) {
            console.error(error);
        } finally {
            finishLoading();
        }
    }, [startLoading]);

    useEffect(() => {
        void loadBooks();
    }, [loadBooks]);

    return (
        <div className="books-page">
            <div className="books-page-header">
                <div>
                    <span className="books-page-eyebrow">Your library</span>
                    <h1>My books</h1>
                    <p>Pick a book and continue your learning journey.</p>
                </div>

                <button
                    className="add-book-button"
                    onClick={() => setIsAddBookModalOpen(true)}
                >
                    + Add book
                </button>
            </div>

            <AddBookModal
                isOpen={isAddBookModalOpen}
                onClose={() => setIsAddBookModalOpen(false)}
                onBookAdded={loadBooks}
            />

            <div className="books-grid">
                {books.map(book => (
                    <BookCard
                        key={book.id}
                        book={book}
                        status={bookStatuses[book.id] ?? book.status}
                        onBooksChanged={loadBooks}
                    />
                ))}
            </div>
        </div>
    );
}