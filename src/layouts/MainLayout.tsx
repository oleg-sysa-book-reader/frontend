import { Outlet, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { NotificationsProvider } from "../hooks/useNotifications";
import Sidebar from "../components/dashboard/Sidebar";
import ExcelImportStatus from "../notifications/ExcelImportStatus";
import ExcelImportToast from "../notifications/ExcelImportToast";
import LearningDataGenerationStatus from "../notifications/LearningDataGenerationStatus";
import UserMenu from "../components/dashboard/UserMenu";
import "./MainLayout.css";

export default function MainLayout() {
    const { pathname } = useLocation();
    const isLandingPage = pathname === "/";
    const isDashboardPage = pathname.startsWith("/dashboard");
    const isReaderPage = pathname.startsWith("/books/");
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        setIsMobileMenuOpen(false);
    }, [pathname]);

    return (
        <NotificationsProvider>
            <div
                className={`main-layout ${isLandingPage ? "is-landing" : ""} ${isDashboardPage ? "is-dashboard" : ""} ${isReaderPage ? "is-reader" : ""}`}
            >
                <header className="main-layout-header">
                    <div className="main-layout-header-left">
                        {!isLandingPage && (
                            <button
                                type="button"
                                className="mobile-menu-toggle"
                                onClick={() => setIsMobileMenuOpen((isOpen) => !isOpen)}
                                aria-label={isMobileMenuOpen ? "Close navigation" : "Open navigation"}
                                aria-expanded={isMobileMenuOpen}
                                aria-controls="mobile-sidebar"
                            >
                                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                            </button>
                        )}

                        <div className="main-layout-logo">
                            BooklyWorld
                        </div>
                    </div>
                    {!isLandingPage && <UserMenu />}
                </header>

                <div className="main-layout-body">
                    {!isLandingPage && (
                        <Sidebar
                            isOpen={isMobileMenuOpen}
                            onNavigate={() => setIsMobileMenuOpen(false)}
                        />
                    )}
                    {isMobileMenuOpen && (
                        <button
                            type="button"
                            className="mobile-menu-overlay"
                            onClick={() => setIsMobileMenuOpen(false)}
                            aria-label="Close navigation"
                        />
                    )}
                    <main className="main-layout-content">
                        <Outlet />
                    </main>
                </div>
            </div>
            <ExcelImportStatus />
            <ExcelImportToast />
            <LearningDataGenerationStatus />
        </NotificationsProvider>
    );
}