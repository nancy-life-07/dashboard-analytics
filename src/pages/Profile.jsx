import React, { useState } from "react";
import { recordMetric, updateMetric, recordEvent, getMetric, listMetrics, getCategoryTotal, getMetricCount } from "../lib/stellar.js";

const nowTs = () => Math.floor(Date.now() / 1000);

const toOutput = (value) => {
    if (typeof value === "string") return value;
    return JSON.stringify(value, null, 2);
};

const truncateAddress = (addr) =>
    addr && addr.length > 12 ? `${addr.slice(0, 6)}...${addr.slice(-6)}` : addr;

export default function Profile({ walletKey, onDisconnect }) {
    const [form, setForm] = useState({
        id: "metric1",
        reporter: walletKey || "",
        metricName: "page_views",
        value: "100",
        newValue: "200",
        category: "traffic",
        eventType: "info",
        description: "System event recorded",
        timestamp: String(nowTs()),
    });
    const [output, setOutput] = useState("");
    const [status, setStatus] = useState("idle");
    const [isBusy, setIsBusy] = useState(false);
    const [loadingAction, setLoadingAction] = useState(null);
    const [countValue, setCountValue] = useState("-");

    const setField = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    };

    const runAction = async (actionName, action) => {
        setIsBusy(true);
        setLoadingAction(actionName);
        setStatus("idle");
        try {
            const result = await action();
            setOutput(toOutput(result ?? "No data found"));
            setStatus("success");
        } catch (error) {
            setOutput(error?.message || String(error));
            setStatus("error");
        } finally {
            setIsBusy(false);
            setLoadingAction(null);
        }
    };

    const onRecordMetric   = () => runAction("recordMetric",   () => recordMetric({ id: form.id.trim(), reporter: form.reporter.trim(), metricName: form.metricName.trim(), value: form.value.trim(), category: form.category.trim(), timestamp: form.timestamp.trim() }));
    const onUpdateMetric   = () => runAction("updateMetric",   () => updateMetric({ id: form.id.trim(), reporter: form.reporter.trim(), newValue: form.newValue.trim(), timestamp: form.timestamp.trim() }));
    const onRecordEvent    = () => runAction("recordEvent",    () => recordEvent({ id: form.id.trim(), reporter: form.reporter.trim(), eventType: form.eventType.trim(), description: form.description.trim(), timestamp: form.timestamp.trim() }));
    const onGetMetric      = () => runAction("getMetric",      () => getMetric(form.id.trim()));
    const onListMetrics    = () => runAction("listMetrics",    () => listMetrics());
    const onGetCatTotal    = () => runAction("getCategoryTotal", async () => { const total = await getCategoryTotal(form.category.trim()); return { category: form.category.trim(), total }; });
    const onGetCount       = () => runAction("getCount",       async () => { const v = await getMetricCount(); setCountValue(String(v)); return { count: v }; });

    const statusClass = status === "success" ? "output-success" : status === "error" ? "output-error" : "output-idle";

    return (
        <div className="profile-page">

            {/* Top Navbar */}
            <nav className="pro-nav">
                <div className="pro-nav-left">
                    <span className="pro-nav-icon">📊</span>
                    <span className="pro-nav-title">Dashboard Analysis</span>
                </div>
                <div className="pro-nav-right">
                    <div className="pro-wallet-info">
                        <span className={`status-dot ${walletKey ? "connected" : "disconnected"}`} />
                        <span className="pro-wallet-addr" id="walletState">
                            {walletKey ? truncateAddress(walletKey) : "Not Connected"}
                        </span>
                        <span className={`wallet-badge ${walletKey ? "badge-connected" : "badge-disconnected"}`}>
                            {walletKey ? "Connected" : "Not Connected"}
                        </span>
                    </div>
                    <button className="pro-disconnect-btn" id="disconnectWallet" onClick={onDisconnect}>
                        Disconnect
                    </button>
                </div>
            </nav>

            {/* Page Header */}
            <header className="pro-header">
                <div className="pro-header-text">
                    <h1>Analytics Dashboard</h1>
                    <p>Record on-chain metrics, log events &amp; query data from the Stellar network.</p>
                </div>
                <div className="pro-header-chip">
                    <span className="chip-label">Metrics Tracked</span>
                    <span className="chip-value">{countValue}</span>
                </div>
            </header>

            {/* Main 3-column grid */}
            <div className="pro-grid">

                {/* ── Column 1: Record Metric ── */}
                <section className="pro-card">
                    <div className="pro-card-header">
                        <div className="pro-card-icon-wrap violet">📈</div>
                        <div>
                            <h2>Record Metric</h2>
                            <p className="pro-card-sub">Submit a new on-chain metric</p>
                        </div>
                    </div>

                    <div className="pro-fields">
                        <div className="pro-row-2">
                            <div className="pro-field">
                                <label htmlFor="metricId">Metric ID</label>
                                <input id="metricId" name="id" value={form.id} onChange={setField} placeholder="metric1" />
                            </div>
                            <div className="pro-field">
                                <label htmlFor="metricName">Metric Name</label>
                                <input id="metricName" name="metricName" value={form.metricName} onChange={setField} placeholder="page_views" />
                            </div>
                        </div>
                        <div className="pro-field">
                            <label htmlFor="reporter">Reporter Address</label>
                            <input id="reporter" name="reporter" value={form.reporter} onChange={setField} placeholder="G..." />
                            <span className="pro-helper">Auto-filled on wallet connect</span>
                        </div>
                        <div className="pro-row-2">
                            <div className="pro-field">
                                <label htmlFor="value">Value (i128)</label>
                                <input id="value" name="value" type="number" value={form.value} onChange={setField} />
                            </div>
                            <div className="pro-field">
                                <label htmlFor="category">Category</label>
                                <input id="category" name="category" value={form.category} onChange={setField} placeholder="traffic" />
                            </div>
                        </div>
                        <div className="pro-field">
                            <label htmlFor="timestamp">Timestamp (u64)</label>
                            <input id="timestamp" name="timestamp" type="number" value={form.timestamp} onChange={setField} />
                            <span className="pro-helper">Unix timestamp</span>
                        </div>
                    </div>

                    <div className="pro-btn-row">
                        <button
                            className={`pro-btn violet ${loadingAction === "recordMetric" ? "btn-loading" : ""}`}
                            onClick={onRecordMetric} disabled={isBusy}
                        >Record Metric</button>
                    </div>

                    {/* Update divider */}
                    <div className="pro-divider">
                        <span>Update Existing</span>
                    </div>

                    <div className="pro-fields">
                        <div className="pro-row-2">
                            <div className="pro-field">
                                <label htmlFor="newValue">New Value (i128)</label>
                                <input id="newValue" name="newValue" type="number" value={form.newValue} onChange={setField} />
                            </div>
                        </div>
                    </div>
                    <div className="pro-btn-row">
                        <button
                            className={`pro-btn pink ${loadingAction === "updateMetric" ? "btn-loading" : ""}`}
                            onClick={onUpdateMetric} disabled={isBusy}
                        >Update Metric</button>
                    </div>
                </section>

                {/* ── Column 2: Record Event ── */}
                <section className="pro-card">
                    <div className="pro-card-header">
                        <div className="pro-card-icon-wrap pink">📝</div>
                        <div>
                            <h2>Record Event</h2>
                            <p className="pro-card-sub">Log a typed on-chain event</p>
                        </div>
                    </div>

                    <div className="pro-fields">
                        <div className="pro-field">
                            <label htmlFor="eventType">Event Type</label>
                            <input id="eventType" name="eventType" value={form.eventType} onChange={setField} placeholder="info / warning / error" />
                        </div>
                        <div className="pro-field">
                            <label htmlFor="description">Description</label>
                            <textarea id="description" name="description" rows="5" value={form.description} onChange={setField} placeholder="Describe the event..." />
                        </div>
                    </div>

                    <div className="pro-btn-row">
                        <button
                            className={`pro-btn pink ${loadingAction === "recordEvent" ? "btn-loading" : ""}`}
                            onClick={onRecordEvent} disabled={isBusy}
                        >Record Event</button>
                    </div>

                    {/* Analytics Queries embedded below event */}
                    <div className="pro-divider"><span>Analytics Queries</span></div>

                    <div className="pro-query-grid">
                        <button className={`pro-query-btn ${loadingAction === "getMetric" ? "btn-loading" : ""}`}       onClick={onGetMetric}   disabled={isBusy}>
                            <span className="qbtn-icon">🔍</span> Get Metric
                        </button>
                        <button className={`pro-query-btn ${loadingAction === "listMetrics" ? "btn-loading" : ""}`}     onClick={onListMetrics} disabled={isBusy}>
                            <span className="qbtn-icon">📋</span> List All
                        </button>
                        <button className={`pro-query-btn ${loadingAction === "getCategoryTotal" ? "btn-loading" : ""}`} onClick={onGetCatTotal} disabled={isBusy}>
                            <span className="qbtn-icon">🗂️</span> Category Total
                        </button>
                        <button className={`pro-query-btn ${loadingAction === "getCount" ? "btn-loading" : ""}`}        onClick={onGetCount}    disabled={isBusy}>
                            <span className="qbtn-icon">🔢</span> Metric Count
                        </button>
                    </div>
                </section>

                {/* ── Column 3: Data Feed ── */}
                <section className="pro-card pro-feed-card">
                    <div className="pro-card-header">
                        <div className="pro-card-icon-wrap cyan">📡</div>
                        <div>
                            <h2>Data Feed</h2>
                            <p className="pro-card-sub">Live query result output</p>
                        </div>
                    </div>

                    <div className={`pro-feed-status ${status}`}>
                        {status === "success" && <span>✓ Success</span>}
                        {status === "error"   && <span>✗ Error</span>}
                        {status === "idle"    && <span>○ Idle</span>}
                    </div>

                    <pre id="output" className={`pro-output ${statusClass}`}>
                        {output || "Connect your wallet and perform an action\nto see results here."}
                    </pre>
                </section>

            </div>
        </div>
    );
}
