import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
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

    const totalClicks = urls.reduce((sum, item) => sum + (item.clicks || 0), 0);

    if (loading) {
        return <p className="page-subtitle">Loading your links...</p>;
    }

    if (error) {
        return (
            <div className="alert-error" role="alert">
                {error}
            </div>
        );
    }

    return (
        <section>
            <div className="dashboard-header">
                <div>
                    <h1 className="page-title">Your links</h1>
                    <div className="dashboard-summary">
                        <span>{urls.length} {urls.length === 1 ? "link" : "links"}</span>
                        <span className="summary-divider" aria-hidden="true" />
                        <span>{totalClicks} total {totalClicks === 1 ? "click" : "clicks"}</span>
                    </div>
                </div>
                <Link to="/" className="btn-primary">
                    New short link
                </Link>
            </div>

            <div className="table-panel">
                {urls.length === 0 ? (
                    <div className="empty-state">
                        <p className="empty-title">No links yet</p>
                        <p className="empty-text">
                            Create your first short URL to start tracking clicks here.
                        </p>
                        <Link to="/" className="btn-primary">
                            Shorten a URL
                        </Link>
                    </div>
                ) : (
                    <table className="links-table">
                        <thead>
                            <tr>
                                <th>Short link</th>
                                <th>Destination</th>
                                <th className="col-clicks">Clicks</th>
                                <th className="col-actions">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {urls.map((item) => {
                                const fullShortUrl = `http://localhost:3000/${item.short_url}`;
                                const isCopied = copiedId === item._id;

                                return (
                                    <tr key={item._id}>
                                        <td>
                                            <a
                                                href={fullShortUrl}
                                                target="_blank"
                                                rel="noreferrer"
                                                className="short-cell-link"
                                            >
                                                /{item.short_url}
                                            </a>
                                        </td>
                                        <td className="dest-cell" title={item.full_url}>
                                            {item.full_url}
                                        </td>
                                        <td className="col-clicks">{item.clicks}</td>
                                        <td className="col-actions">
                                            <div className="row-actions">
                                                <a
                                                    href={fullShortUrl}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                    className="btn-secondary"
                                                >
                                                    Open
                                                </a>
                                                <button
                                                    type="button"
                                                    className={
                                                        isCopied
                                                            ? "btn-secondary is-copied"
                                                            : "btn-secondary"
                                                    }
                                                    onClick={() =>
                                                        handleCopy(item._id, item.short_url)
                                                    }
                                                >
                                                    {isCopied ? "Copied" : "Copy"}
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                )}
            </div>
        </section>
    );
};

export default DashboardPage;
