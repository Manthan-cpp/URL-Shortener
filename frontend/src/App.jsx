import { Routes, Route, NavLink, Link, Navigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext.jsx";
import HomePage from "./pages/HomePage.jsx";
import AuthPage from "./pages/AuthPage.jsx";
import DashboardPage from "./pages/DashboardPage.jsx";

function App() {
    const { user, loading, logout } = useAuth();

    if (loading) {
        return <div className="loading-screen">Loading workspace...</div>;
    }

    return (
        <div className="app-shell">
            <header className="topbar">
                <div className="topbar-inner">
                    <Link to="/" className="brand-link">
                        <span className="brand-mark" aria-hidden="true">
                            <svg
                                width="16"
                                height="16"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            >
                                <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                                <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
                            </svg>
                        </span>
                        <span>Shortlink</span>
                    </Link>

                    <nav className="nav-links" aria-label="Primary navigation">
                        <NavLink
                            to="/"
                            end
                            className={({ isActive }) =>
                                isActive ? "nav-item is-active" : "nav-item"
                            }
                        >
                            Shorten
                        </NavLink>

                        {user ? (
                            <>
                                <NavLink
                                    to="/dashboard"
                                    className={({ isActive }) =>
                                        isActive ? "nav-item is-active" : "nav-item"
                                    }
                                >
                                    Dashboard
                                </NavLink>
                                <span className="nav-divider" aria-hidden="true" />
                                <span className="nav-user">{user.name}</span>
                                <button
                                    type="button"
                                    className="nav-action-btn"
                                    onClick={logout}
                                >
                                    Log out
                                </button>
                            </>
                        ) : (
                            <>
                                <span className="nav-divider" aria-hidden="true" />
                                <Link to="/auth" className="nav-primary-link">
                                    Sign in
                                </Link>
                            </>
                        )}
                    </nav>
                </div>
            </header>

            <main className="main-content">
                <Routes>
                    <Route path="/" element={<HomePage />} />
                    <Route
                        path="/auth"
                        element={user ? <Navigate to="/dashboard" /> : <AuthPage />}
                    />
                    <Route
                        path="/dashboard"
                        element={user ? <DashboardPage /> : <Navigate to="/auth" />}
                    />
                </Routes>
            </main>
        </div>
    );
}

export default App;
