const LAST_READ_BOOK_KEY = "booklyworld:last-read-book-id";

export function getLastReadBookId(): number | null {
    const value = window.localStorage.getItem(LAST_READ_BOOK_KEY);
    if (!value) {
        return null;
    }

    const bookId = Number(value);
    return Number.isInteger(bookId) && bookId > 0 ? bookId : null;
}

export function setLastReadBookId(bookId: number): void {
    window.localStorage.setItem(LAST_READ_BOOK_KEY, String(bookId));
    window.dispatchEvent(new Event("last-read-book-changed"));
}

export function clearLastReadBookId(): void {
    window.localStorage.removeItem(LAST_READ_BOOK_KEY);
    window.dispatchEvent(new Event("last-read-book-changed"));
}
