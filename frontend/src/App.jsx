import { Routes, Route, Link, Navigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext.jsx";
import HomePage from "./pages/HomePage.jsx";
import AuthPage from "./pages/AuthPage.jsx";
import DashboardPage from "./pages/DashboardPage.jsx";

function App() {
    const { user, loading, logout } = useAuth();

    if (loading) return <p>Loading...</p>;

    return (
        <div>
            <nav>
                <Link to="/">Home</Link>{" | "}
                {user ? (
                    <>
                        <Link to="/dashboard">Dashboard</Link>{" | "}
                        <span>Hi, {user.name}</span>{" "}
                        <button onClick={logout}>Logout</button>
                    </>
                ) : (
                    <Link to="/auth">Login / Register</Link>
                )}
            </nav>

            <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/auth" element={user ? <Navigate to="/dashboard" /> : <AuthPage />} />
                <Route path="/dashboard" element={user ? <DashboardPage /> : <Navigate to="/auth" />} />
            </Routes>
        </div>
    );
}

export default App;