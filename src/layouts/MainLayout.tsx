import { Outlet } from "react-router-dom";
import { NotificationsProvider } from "../hooks/useNotifications";
import ExcelImportStatus from "../notifications/ExcelImportStatus";
import ExcelImportToast from "../notifications/ExcelImportToast";
import LearningDataGenerationStatus from "../notifications/LearningDataGenerationStatus";
import "./MainLayout.css";

export default function MainLayout() {
    return (
        <NotificationsProvider>
            <div className="main-layout">
                <header className="main-layout-header">
                    <div className="main-layout-logo">
                        BooklyWorld
                    </div>
                </header>

                <main className="main-layout-content">
                    <Outlet />
                </main>
            </div>
            <ExcelImportStatus />
            <ExcelImportToast />
            <LearningDataGenerationStatus />
        </NotificationsProvider>
    );
}