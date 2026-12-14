import { useState } from "react";
import { Link } from "react-router-dom";
import { createShortUrl } from "../api/shortUrl.api.js";
import { useAuth } from "../context/AuthContext.jsx";

const HomePage = () => {
    const [url, setUrl] = useState("");
    const [slug, setSlug] = useState("");
    const [shortUrl, setShortUrl] = useState("");
    const [error, setError] = useState("");
    const [copied, setCopied] = useState(false);
    const [submitting, setSubmitting] = useState(false);

    const { user } = useAuth();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setShortUrl("");
        setCopied(false);
        setSubmitting(true);
        try {
            const data = await createShortUrl(url, slug.trim() || undefined);
            setShortUrl(data);
        } catch (err) {
            setError(err.message);
        } finally {
            setSubmitting(false);
        }
    };

    const handleCopy = () => {
        navigator.clipboard.writeText(shortUrl);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <section className="workbench-wrap">
            <div className="page-header">
                <h1 className="page-title">Shorten a URL</h1>
                <p className="page-subtitle">
                    Paste any long web address to create a compact redirect link.
                </p>
            </div>

            <div className="panel">
                <form className="form-stack" onSubmit={handleSubmit}>
                    <div className="field-group">
                        <label htmlFor="long-url" className="field-label">
                            Destination URL
                        </label>
                        <input
                            id="long-url"
                            type="url"
                            className="text-input"
                            placeholder="https://example.com/articles/long-path"
                            value={url}
                            onChange={(e) => setUrl(e.target.value)}
                            required
                        />
                    </div>

                    {user && (
                        <div className="field-group">
                            <label htmlFor="custom-slug" className="field-label">
                                Custom alias{" "}
                                <span className="field-hint">(optional)</span>
                            </label>
                            <div className="prefix-input-group">
                                <span className="input-prefix">localhost:3000/</span>
                                <input
                                    id="custom-slug"
                                    type="text"
                                    className="text-input"
                                    placeholder="my-link"
                                    value={slug}
                                    onChange={(e) => setSlug(e.target.value)}
                                />
                            </div>
                        </div>
                    )}

                    <button
                        type="submit"
                        className="btn-primary"
                        disabled={submitting}
                    >
                        {submitting ? "Shortening..." : "Create short link"}
                    </button>
                </form>

                {error && (
                    <div className="alert-error" role="alert">
                        {error}
                    </div>
                )}

                {shortUrl && (
                    <div className="result-strip">
                        <div className="result-meta">
                            <span className="result-label">Short link ready</span>
                            <a
                                href={shortUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="result-url"
                            >
                                {shortUrl}
                            </a>
                        </div>
                        <div className="result-actions">
                            <a
                                href={shortUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="btn-secondary"
                            >
                                Open
                                <svg
                                    width="14"
                                    height="14"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.75"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    aria-hidden="true"
                                >
                                    <path d="M7 17 17 7" />
                                    <path d="M7 7h10v10" />
                                </svg>
                            </a>
                            <button
                                type="button"
                                className={
                                    copied ? "btn-secondary is-copied" : "btn-secondary"
                                }
                                onClick={handleCopy}
                            >
                                {copied ? (
                                    <>
                                        <svg
                                            width="14"
                                            height="14"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            aria-hidden="true"
                                        >
                                            <path d="M20 6 9 17l-5-5" />
                                        </svg>
                                        Copied
                                    </>
                                ) : (
                                    <>
                                        <svg
                                            width="14"
                                            height="14"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="1.75"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            aria-hidden="true"
                                        >
                                            <rect width="14" height="14" x="8" y="8" rx="2" />
                                            <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
                                        </svg>
                                        Copy
                                    </>
                                )}
                            </button>
                        </div>
                    </div>
                )}

                {!user && (
                    <div className="helper-footer">
                        <span>Need custom aliases and click tracking?</span>
                        <Link to="/auth" className="inline-link">
                            Sign in
                        </Link>
                    </div>
                )}
            </div>
        </section>
    );
};

export default HomePage;
