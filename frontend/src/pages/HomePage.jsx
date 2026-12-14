import { useState } from "react";
import { createShortUrl } from "../api/shortUrl.api.js";
import { useAuth } from "../context/AuthContext.jsx";

const HomePage = () => {
    const [url, setUrl] = useState("");
    const [slug, setSlug] = useState("");
    const [shortUrl, setShortUrl] = useState("");
    const [error, setError] = useState("");
    const [copied, setCopied] = useState(false);

    const { user } = useAuth();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setShortUrl("");
        try {
            const data = await createShortUrl(url, slug || undefined);
            setShortUrl(data);
        } catch (err) {
            setError(err.message);
        }
    };

    const handleCopy = () => {
        navigator.clipboard.writeText(shortUrl);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div>
            <h1>URL Shortener</h1>
            <form onSubmit={handleSubmit}>
                <input
                    type="url"
                    placeholder="Enter your long URL"
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    required
                />
                {user && (
                    <input
                        type="text"
                        placeholder="Custom slug (optional)"
                        value={slug}
                        onChange={(e) => setSlug(e.target.value)}
                    />
                )}
                <button type="submit">Shorten URL</button>
            </form>

            {error && <p style={{ color: "red" }}>{error}</p>}

            {shortUrl && (
                <div>
                    <a href={shortUrl} target="_blank" rel="noreferrer">{shortUrl}</a>
                    <button onClick={handleCopy}>{copied ? "Copied!" : "Copy"}</button>
                </div>
            )}
        </div>
    );
};

export default HomePage;