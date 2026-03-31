import React, { useState } from "react";
import { checkConnection } from "../lib/stellar.js";

export default function Landing({ onConnected }) {
    const [isConnecting, setIsConnecting] = useState(false);
    const [error, setError] = useState("");

    const handleConnect = async () => {
        setIsConnecting(true);
        setError("");
        try {
            const user = await checkConnection();
            if (user && user.publicKey) {
                onConnected(user.publicKey);
            } else {
                setError("Wallet not found. Please install Freighter.");
            }
        } catch (err) {
            setError(err?.message || "Connection failed. Please try again.");
        } finally {
            setIsConnecting(false);
        }
    };

    return (
        <div className="landing-page">
            {/* Navbar */}
            <nav className="landing-nav">
                <span className="landing-nav-brand">
                    <span className="landing-nav-icon">📊</span>
                    Dashboard Analysis
                </span>
                <button
                    className={`landing-connect-btn ${isConnecting ? "btn-loading" : ""}`}
                    onClick={handleConnect}
                    disabled={isConnecting}
                    id="landingConnect"
                >
                    {isConnecting ? "" : "Connect Wallet"}
                </button>
            </nav>

            {/* Open Hero — centered, no box */}
            <div className="landing-hero landing-hero-center">
                <div className="hero-eyebrow">
                    <span className="hero-badge">⚡ Powered by Stellar Soroban</span>
                </div>

                <h1 className="landing-title">
                    On-Chain Analytics<br />
                    <span className="landing-title-accent">Dashboard</span>
                </h1>

                <p className="landing-subtitle">
                    Record metrics, log events, and query real-time analytics data<br />
                    directly on the Stellar blockchain — secured by your Freighter wallet.
                </p>

                {error && <p className="landing-error">⚠ {error}</p>}

                <div className="landing-stats">
                    <div className="landing-stat">
                        <span className="stat-icon">📈</span>
                        <span className="stat-label">On-Chain Metrics</span>
                    </div>
                    <div className="landing-stat-divider" />
                    <div className="landing-stat">
                        <span className="stat-icon">📝</span>
                        <span className="stat-label">Event Logging</span>
                    </div>
                    <div className="landing-stat-divider" />
                    <div className="landing-stat">
                        <span className="stat-icon">🔍</span>
                        <span className="stat-label">Analytics Queries</span>
                    </div>
                    <div className="landing-stat-divider" />
                    <div className="landing-stat">
                        <span className="stat-icon">🔐</span>
                        <span className="stat-label">Wallet-Secured</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
