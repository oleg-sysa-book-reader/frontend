import { Outlet, useLocation } from "react-router-dom";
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

    return (
        <NotificationsProvider>
            <div className="main-layout">
                <header className="main-layout-header">
                    <div className="main-layout-logo">
                        BooklyWorld
                    </div>
                    {!isLandingPage && <UserMenu />}
                </header>

                <div className="main-layout-body">
                    {!isLandingPage && <Sidebar />}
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