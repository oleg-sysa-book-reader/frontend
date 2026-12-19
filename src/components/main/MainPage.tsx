import { useState } from "react";
import "./mainPageStyles.css";
import RegisterForm from "../auth/RegisterForm";
import LoginForm from "../auth/LoginForm";


export default function MainPage() {
    const [showRegister, setShowRegister] = useState(false);
    const [showLogin, setShowLogin] = useState(false);


    const handleRegisterClick = () => {
        setShowRegister(true);
        setShowLogin(false);
    };

    const handleLoginClick = () => {
        setShowLogin(true);
        setShowRegister(false);
    };

    return (
        <main className="main-page">
            <div className="main-page-glow main-page-glow-one" />
            <div className="main-page-glow main-page-glow-two" />
            <div className="main-page-spark main-page-spark-one" />
            <div className="main-page-spark main-page-spark-two" />

            <header className="main-page-header">
                <div className="main-page-brand">
                    <span className="main-page-brand-mark">B</span>
                    <span>BooklyWorld</span>
                </div>
                <nav className="auth-links" aria-label="Account">
                    <button className="auth-link-secondary" onClick={handleLoginClick}>
                        Log in
                    </button>
                    <button className="auth-link-primary" onClick={handleRegisterClick}>
                        Get started
                    </button>
                </nav>
            </header>

            {showRegister && (
                <div className="auth-form-container">
                    <RegisterForm onClose={() => setShowRegister(false)} />
                </div>
            )}
            {showLogin && (
                <div className="auth-form-container">
                    <LoginForm onClose={() => setShowLogin(false)} />
                </div>
            )}

            <section className="hero">
                <div className="hero-copy">
                    <span className="hero-eyebrow">A calmer way to learn</span>
                    <h1>Read more.<br /><span>Remember better.</span></h1>
                    <p>
                        Turn every book into a gentle learning journey. Save words,
                        discover meanings and build your vocabulary at your own pace.
                    </p>
                    <div className="hero-actions">
                        <button className="hero-primary" onClick={handleRegisterClick}>
                            Start learning
                        </button>
                        <button className="hero-secondary" onClick={handleLoginClick}>
                            I already have an account
                        </button>
                    </div>
                    <div className="hero-benefits" aria-label="Benefits">
                        <span>Personal vocabulary</span>
                        <span>Smart translations</span>
                        <span>Gentle progress</span>
                    </div>
                </div>

                <div className="hero-visual" aria-hidden="true">
                    <div className="hero-orbit hero-orbit-one" />
                    <div className="hero-orbit hero-orbit-two" />
                    <div className="hero-book">
                        <div className="hero-book-top">
                            <span>Today&apos;s reading</span>
                            <span>12 min</span>
                        </div>
                        <div className="hero-book-lines">
                            <i />
                            <i />
                            <i />
                            <i />
                        </div>
                        <div className="hero-word-card">
                            <span className="hero-word-label">Word of the day</span>
                            <strong>serendipity</strong>
                            <span>the chance occurrence of a happy discovery</span>
                        </div>
                    </div>
                    <div className="hero-floating-chip hero-floating-chip-one">
                        <span>+</span> 24 new words
                    </div>
                    <div className="hero-floating-chip hero-floating-chip-two">
                        <span>●</span> 7 day streak
                    </div>
                </div>
            </section>
        </main>
    );
}