import { Outlet } from "react-router-dom";
import "./Dashboard.css";

export default function DashboardPage() {
    return (
        <main className="dashboard-page">
            <div className="dashboard-container">
                <section className="dashboard-content">
                    <Outlet />
                </section>
            </div>
        </main>
    );
}