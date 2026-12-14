import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { loginUser, registerUser } from "../api/user.api.js";
import { useAuth } from "../context/AuthContext.jsx";

const AuthPage = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);

    const { setUser } = useAuth();
    const navigate = useNavigate();

    const switchMode = (loginMode) => {
        setIsLogin(loginMode);
        setError("");
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setSubmitting(true);
        try {
            const data = isLogin
                ? await loginUser(email, password)
                : await registerUser(name, email, password);

            setUser(data.user);
            navigate("/dashboard");
        } catch (err) {
            setError(err.message);
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <section className="auth-wrap">
            <div className="page-header">
                <h1 className="page-title">
                    {isLogin ? "Sign in" : "Create an account"}
                </h1>
                <p className="page-subtitle">
                    {isLogin
                        ? "Access your saved short links and click counts."
                        : "Save custom aliases and track clicks from your dashboard."}
                </p>
            </div>

            <div className="panel">
                <div className="segmented-tabs" role="tablist" aria-label="Authentication mode">
                    <button
                        type="button"
                        role="tab"
                        aria-selected={isLogin}
                        className={isLogin ? "segmented-tab is-active" : "segmented-tab"}
                        onClick={() => switchMode(true)}
                    >
                        Sign in
                    </button>
                    <button
                        type="button"
                        role="tab"
                        aria-selected={!isLogin}
                        className={!isLogin ? "segmented-tab is-active" : "segmented-tab"}
                        onClick={() => switchMode(false)}
                    >
                        Register
                    </button>
                </div>

                <form className="form-stack" onSubmit={handleSubmit}>
                    {!isLogin && (
                        <div className="field-group">
                            <label htmlFor="auth-name" className="field-label">
                                Full name
                            </label>
                            <input
                                id="auth-name"
                                type="text"
                                className="text-input"
                                placeholder="Manthan"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                            />
                        </div>
                    )}

                    <div className="field-group">
                        <label htmlFor="auth-email" className="field-label">
                            Email address
                        </label>
                        <input
                            id="auth-email"
                            type="email"
                            className="text-input"
                            placeholder="you@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    <div className="field-group">
                        <label htmlFor="auth-password" className="field-label">
                            Password
                        </label>
                        <input
                            id="auth-password"
                            type="password"
                            className="text-input"
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        className="btn-primary"
                        disabled={submitting}
                    >
                        {submitting
                            ? isLogin
                                ? "Signing in..."
                                : "Creating account..."
                            : isLogin
                              ? "Sign in"
                              : "Create account"}
                    </button>
                </form>

                {error && (
                    <div className="alert-error" role="alert">
                        {error}
                    </div>
                )}
            </div>
        </section>
    );
};

export default AuthPage;
