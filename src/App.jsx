import { useState } from "react";
import { marked } from "marked";
import "./App.css";

const PRODUCTS = [
  "Carbon Credits — EU ETS (EUAs)",
  "EACs / GOOs (Guarantees of Origin)",
  "Biomethane Certificates",
  "Power Purchase Agreements (PPAs)",
  "Renewable Energy Certificates (RECs)",
  "Carbon Offsetting — Voluntary Credits",
  "Energy Efficiency Certificates (EECs)",
  "Clean Transport / Biotickets",
  "F-Gas Quota Trading",
  "CBAM & CSRD Compliance",
  "GPAs (Gas Purchase Agreements)",
];

const REGIONS = [
  "Netherlands",
  "Germany",
  "United Kingdom",
  "Nordics",
  "France & Belgium",
  "Spain & Portugal",
  "Switzerland & Austria",
  "North America (US & Canada)",
  "Asia — I-RECs",
  "Africa — I-RECs",
  "Global Overview",
];

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;

export default function App() {
  const [product, setProduct] = useState(PRODUCTS[0]);
  const [region, setRegion] = useState(REGIONS[0]);
  const [clientName, setClientName] = useState("");
  const [briefing, setBriefing] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");

  const generate = async () => {
    setLoading(true);
    setBriefing("");
    setError("");

    try {
      const res = await fetch(
        `${SUPABASE_URL}/functions/v1/generate-briefing`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            apikey: SUPABASE_ANON_KEY,
            Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
          },
          body: JSON.stringify({ product, region, clientName }),
        }
      );

      const data = await res.json();
      if (data.error) throw new Error(data.error);
      setBriefing(data.briefing);
    } catch (err) {
      setError("Something went wrong. Check your connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  const copy = () => {
    navigator.clipboard.writeText(briefing);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="app">
      <header className="header">
        <div className="logo-area">
          <div className="logo-dot" />
          <span className="logo-label">AFS Energy</span>
        </div>
        <h1 className="title">Desk Brief</h1>
        <p className="subtitle">AI-powered morning market intelligence for energy brokers</p>
      </header>

      <div className="controls">
        <div className="field">
          <label>Product</label>
          <div className="chip-grid">
            {PRODUCTS.map((p) => (
              <button
                key={p}
                className={`chip ${product === p ? "chip-active" : ""}`}
                onClick={() => setProduct(p)}
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        <div className="field">
          <label>Region</label>
          <div className="chip-grid">
            {REGIONS.map((r) => (
              <button
                key={r}
                className={`chip ${region === r ? "chip-active" : ""}`}
                onClick={() => setRegion(r)}
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        <div className="field">
          <label>Client name <span className="optional">optional</span></label>
          <input
            type="text"
            placeholder="e.g. Shell, Vattenfall..."
            value={clientName}
            onChange={(e) => setClientName(e.target.value)}
          />
        </div>

        <button
          className={`generate-btn ${loading ? "loading" : ""}`}
          onClick={generate}
          disabled={loading}
        >
          {loading ? (
            <span className="loading-inner">
              <span className="spinner" />
              Generating briefing...
            </span>
          ) : "Generate briefing"}
        </button>
      </div>

      {error && <div className="error">{error}</div>}

      {briefing && (
        <div className="output">
          <div className="output-header">
            <div className="output-meta">
              <span className="output-tag">{product}</span>
              <span className="output-tag">{region}</span>
              {clientName && <span className="output-tag">{clientName}</span>}
            </div>
            <button className="copy-btn" onClick={copy}>
              {copied ? "Copied!" : "Copy"}
            </button>
          </div>
          <div
            className="briefing-text"
            dangerouslySetInnerHTML={{ __html: marked(briefing) }}
          />
        </div>
      )}

      <footer className="footer">
        Proof of concept — built for AFS Energy · April 2026
      </footer>
    </div>
  );
}
