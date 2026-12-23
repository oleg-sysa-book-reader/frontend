import { NavLink } from "react-router-dom";
import "./Dashboard.css";

type SidebarProps = {
    isOpen?: boolean;
    onNavigate?: () => void;
};

export default function Sidebar({ isOpen = false, onNavigate }: SidebarProps) {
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
        </aside>
    );
}