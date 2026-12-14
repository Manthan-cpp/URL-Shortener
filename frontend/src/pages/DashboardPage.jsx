import { useEffect, useState } from "react";
import { getAllUserUrls } from "../api/user.api.js";

const DashboardPage = () => {
    const [urls, setUrls] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [copiedId, setCopiedId] = useState(null);

    useEffect(() => {
        const fetchUrls = async () => {
            try {
                const data = await getAllUserUrls();
                setUrls(data.urls);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };
        fetchUrls();
    }, []);

    const handleCopy = (id, shortCode) => {
        navigator.clipboard.writeText(`http://localhost:3000/${shortCode}`);
        setCopiedId(id);
        setTimeout(() => setCopiedId(null), 2000);
    };

    if (loading) return <p>Loading your URLs...</p>;
    if (error) return <p style={{ color: "red" }}>{error}</p>;

    return (
        <div>
            <h1>Your Dashboard</h1>
            {urls.length === 0 ? (
                <p>No URLs created yet.</p>
            ) : (
                <ul>
                    {urls.map((item) => (
                        <li key={item._id}>
                            <p>Original: {item.full_url}</p>
                            <p>
                                Short:{" "}
                                <a
                                    href={`http://localhost:3000/${item.short_url}`}
                                    target="_blank"
                                    rel="noreferrer"
                                >
                                    {`http://localhost:3000/${item.short_url}`}
                                </a>
                            </p>
                            <p>Clicks: {item.clicks}</p>
                            <button onClick={() => handleCopy(item._id, item.short_url)}>
                                {copiedId === item._id ? "Copied!" : "Copy"}
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default DashboardPage;