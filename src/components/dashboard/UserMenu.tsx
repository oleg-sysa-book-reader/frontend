import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { LogOut, UserRound } from "lucide-react";
import { Logout } from "../../api/Auth";
import { getUserInfo } from "../../api/ApiClient";
import "./UserMenu.css";

export default function UserMenu() {
    const navigate = useNavigate();
    const [userName, setUserName] = useState("Account");
    const [isLoggingOut, setIsLoggingOut] = useState(false);

    useEffect(() => {
        let isCurrent = true;

        void getUserInfo()
            .then((response) => {
                if (isCurrent && response.success) {
                    setUserName(response.data.name);
                }
            })
            .catch((error: unknown) => {
                if (isCurrent) {
                    console.error("Failed to load user name:", error);
                }
            });

        return () => {
            isCurrent = false;
        };
    }, []);

    const handleLogout = async () => {
        try {
            setIsLoggingOut(true);
            await Logout();
            navigate("/");
        } catch (error) {
            console.error("Failed to logout:", error);
            setIsLoggingOut(false);
        }
    };

    return (
        <div className="user-menu">
            <div className="user-menu-name">
                <span className="user-menu-avatar" aria-hidden="true">
                    <UserRound size={17} />
                </span>
                <span>{userName}</span>
            </div>

            <button
                type="button"
                className="user-menu-logout"
                onClick={handleLogout}
                disabled={isLoggingOut}
            >
                <LogOut size={17} />
                <span>{isLoggingOut ? "Logging out..." : "Logout"}</span>
            </button>
        </div>
    );
}
