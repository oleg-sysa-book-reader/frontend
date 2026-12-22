import { useEffect, useState } from "react";
import { Languages, Mail, UserRound } from "lucide-react";
import { getUserInfo } from "../../api/ApiClient";
import type { UserInfo } from "../../api/models/user";
import { useGlobalLoading } from "../loading/GlobalLoadingContext";
import "./Profile.css";

const LANGUAGE_NAMES: Record<string, string> = {
    en: "English",
    ua: "Ukrainian",
    de: "German",
    fr: "French",
    es: "Spanish",
    pl: "Polish",
    ru: "Russian"
};

function getLanguageName(code?: string) {
    if (!code) {
        return "Not provided";
    }

    return LANGUAGE_NAMES[code.toLowerCase()] ?? code;
}

export default function Profile() {
    const [userInfo, setUserInfo] = useState<UserInfo | null>(null);
    const [error, setError] = useState<string | null>(null);
    const { startLoading } = useGlobalLoading();

    useEffect(() => {
        let isCurrent = true;
        const finishLoading = startLoading();

        void getUserInfo()
            .then((response) => {
                if (!isCurrent) {
                    return;
                }

                if (!response.success) {
                    setError(response.errorMessage || "Failed to load user info.");
                    return;
                }

                setUserInfo(response.data);
            })
            .catch((requestError: unknown) => {
                if (isCurrent) {
                    setError(
                        requestError instanceof Error
                            ? requestError.message
                            : "Failed to load user info."
                    );
                }
            })
            .finally(() => {
                if (isCurrent) {
                    finishLoading();
                }
            });

        return () => {
            isCurrent = false;
            finishLoading();
        };
    }, [startLoading]);

    return (
        <section className="profile-page">
            <header className="profile-header">
                <span className="profile-eyebrow">Your account</span>
                <h1>Profile</h1>
                <p>Manage your learning preferences and account details.</p>
            </header>

            {error && (
                <p className="profile-error" role="alert">{error}</p>
            )}

            {userInfo && (
                <article className="profile-card">
                    <div className="profile-avatar" aria-hidden="true">
                        {userInfo.name.charAt(0).toUpperCase()}
                    </div>

                    <div className="profile-card-heading">
                        <h2>{userInfo.name}</h2>
                        <span>BooklyWorld learner</span>
                    </div>

                    <dl className="profile-details">
                        <div className="profile-detail">
                            <dt><Mail size={18} /> Email</dt>
                            <dd>{userInfo.email}</dd>
                        </div>

                        <div className="profile-detail">
                            <dt><Languages size={18} /> Current language</dt>
                            <dd>{getLanguageName(userInfo.sourceLanguage)}</dd>
                        </div>

                        <div className="profile-detail">
                            <dt><UserRound size={18} /> Learning language</dt>
                            <dd>{getLanguageName(userInfo.targetLanguage)}</dd>
                        </div>

                    </dl>
                </article>
            )}
        </section>
    );
}