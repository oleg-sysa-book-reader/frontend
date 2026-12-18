import { useState } from "react";
import { Register, googleAuth } from "../../api/Auth";
import { useNavigate } from "react-router-dom";
import "./AuthStyles.css";

interface RegisterFormProps {
    onClose: () => void;
}

export default function RegisterForm({ onClose }: RegisterFormProps) {

    const [login, setLogin] = useState("");
    const [password, setPassword] = useState("");
    const [name, setName] = useState("");
    const [primaryLanguage, setPrimaryLanguage] = useState("en");
    const [learningLanguage, setLearningLanguage] = useState("ua");
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [isExternalLoading, setIsExternalLoading] = useState(false);
    const navigate = useNavigate();

    const handleRegisterButtonClick = async () => {
        setError("");
        if (!name.trim()) {
            setError("Enter your name");
            return;
        }
        if (primaryLanguage === learningLanguage) {
            setError("Primary and learning languages must be different");
            return;
        }

        setIsLoading(true);
        try {
            const result = await Register(
                login,
                password,
                name.trim(),
                primaryLanguage,
                learningLanguage
            );
            if (result.success) {
                onClose();
                navigate("/dashboard");
            }
            else {
                setError(result.errorMessage ?? "Failed to register");
            }
        }
        catch {
            setError("Failed to register");
        }
        finally {
            setIsLoading(false);
        }
    };

    const handleGoogleRegister = () => {
        setError("");
        if (!name.trim()) {
            setError("Enter your name");
            return;
        }
        if (primaryLanguage === learningLanguage) {
            setError("Primary and learning languages must be different");
            return;
        }

        setIsExternalLoading(true);
        googleAuth("register", {
            name: name.trim(),
            primaryLanguage,
            learningLanguage
        });
    };

    return (
        <div className="auth-form">
            <div className="auth-form-header">
                <button
                    type="button"
                    className="auth-form-close"
                    onClick={onClose}
                >
                    ×
                </button>
                <h2>Register</h2>
            </div>

            <input
                type="text"
                placeholder="Email"
                value={login}
                onChange={(e) => setLogin(e.target.value)}
            />

            <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />

            <input
                type="text"
                placeholder="Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />

            <select
                value={primaryLanguage}
                onChange={(e) => setPrimaryLanguage(e.target.value)}
                aria-label="Primary language"
            >
                <option value="en">English</option>
                <option value="ua">Ukrainian</option>
                <option value="de">German</option>
                <option value="fr">French</option>
                <option value="es">Spanish</option>
                <option value="pl">Polish</option>
                <option value="ru">Russian</option>
            </select>

            <select
                value={learningLanguage}
                onChange={(e) => setLearningLanguage(e.target.value)}
                aria-label="Language to learn"
            >
                <option value="ua">Ukrainian</option>
                <option value="en">English</option>
                <option value="de">German</option>
                <option value="fr">French</option>
                <option value="es">Spanish</option>
                <option value="pl">Polish</option>
            </select>
            {error && <div className="auth-form-error">{error}</div>}

            <button onClick={handleRegisterButtonClick}
                type="button"
                disabled={isLoading}>
                {isLoading ? (
                    <span className="spinner"></span>
                ) : (
                    "Register"
                )}
            </button>
            <button
                type="button"
                onClick={handleGoogleRegister}
                disabled={isExternalLoading}
            >
                {isExternalLoading ? (
                    <span className="spinner"></span>
                ) : (
                    "Continue with Google"
                )}

            </button>
        </div>
    );
}