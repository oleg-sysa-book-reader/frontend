import { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { getAllUserBooks } from "../../api/ApiClient";
import {
    clearLastReadBookId,
    getLastReadBookId
} from "../../api/lastReadBook";
import "./Dashboard.css";

type SidebarProps = {
    isOpen?: boolean;
    onNavigate?: () => void;
};

export default function Sidebar({ isOpen = false, onNavigate }: SidebarProps) {
    const navigate = useNavigate();
    const [lastReadBookId, setLastReadBookId] = useState<number | null>(null);
    const [lastReadError, setLastReadError] = useState("");

    useEffect(() => {
        const updateLastReadBook = () => {
            setLastReadBookId(getLastReadBookId());
            setLastReadError("");
        };

        updateLastReadBook();
        window.addEventListener("last-read-book-changed", updateLastReadBook);
        window.addEventListener("storage", updateLastReadBook);

        return () => {
            window.removeEventListener("last-read-book-changed", updateLastReadBook);
            window.removeEventListener("storage", updateLastReadBook);
        };
    }, []);

    const handleContinueReading = async () => {
        if (!lastReadBookId) {
            return;
        }

        try {
            const response = await getAllUserBooks();
            const book = response.success
                ? response.data.find((item) => item.id === lastReadBookId)
                : undefined;

            if (!book || book.status !== 4) {
                clearLastReadBookId();
                setLastReadError("Last read book is no longer available.");
                return;
            }

            navigate(`/books/${lastReadBookId}`);
            onNavigate?.();
        } catch (error) {
            console.error("Failed to open last read book:", error);
            setLastReadError("Could not open the last read book.");
        }
    };

    return (
        <aside
            id="mobile-sidebar"
            className={`dashboard-sidebar ${isOpen ? "open" : ""}`}
        >
            <nav>
                <NavLink
                    to="/dashboard"
                    end
                    onClick={onNavigate}
                    className={({ isActive }) =>
                        `sidebar-item ${isActive ? "active" : ""}`
                    }
                >
                    Books
                </NavLink>

                <NavLink
                    to="/dashboard/profile"
                    onClick={onNavigate}
                    className={({ isActive }) =>
                        `sidebar-item ${isActive ? "active" : ""}`
                    }
                >
                    Profile
                </NavLink>

                <NavLink
                    to="/dashboard/words"
                    onClick={onNavigate}
                    className={({ isActive }) =>
                        `sidebar-item ${isActive ? "active" : ""}`
                    }
                >
                    Words
                </NavLink>

                <NavLink
                    to="/dashboard/learning-mode"
                    onClick={onNavigate}
                    className={({ isActive }) =>
                        `sidebar-item ${isActive ? "active" : ""}`
                    }
                >
                    Learning mode
                </NavLink>

            </nav>

            <button
                type="button"
                className="sidebar-item sidebar-continue-reading"
                disabled={!lastReadBookId}
                onClick={() => void handleContinueReading()}
            >
                <span>Continue reading</span>
            </button>
            {lastReadError && (
                <div className="sidebar-continue-error" role="alert">
                    {lastReadError}
                </div>
            )}
        </aside>
    );
}