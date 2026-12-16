import React, { useState } from "react";
import { contact } from "../../constants/site";

const TrackOrder = () => {
  const [reference, setReference] = useState("");
  const [requestFor, setRequestFor] = useState("");

  const onSubmit = (e) => {
    e.preventDefault();
    const ref = reference.trim();
    if (ref) setRequestFor(ref);
  };

  const subject = encodeURIComponent(`Order status request — ${requestFor}`);
  const body = encodeURIComponent(`Hello OUMU,\n\nPlease send an update on my order.\nOrder reference: ${requestFor}\n\nThank you.`);

  return (
    <div className="tool-panel">
      <span className="micro">Order updates</span>
      <h3>Track your order</h3>
      <p>Use your order reference to email OUMU for an update.</p>
      <form onSubmit={onSubmit}>
        <label htmlFor="tracking-number">Order reference</label>
        <div className="tool-form">
          <input
            id="tracking-number"
            autoComplete="off"
            placeholder="Your order reference"
            required
            value={reference}
            onChange={(e) => setReference(e.target.value)}
          />
          <button className="tool-button" type="submit">Prepare request</button>
        </div>
      </form>
      <div className="tool-result" role="status" aria-live="polite">
        {requestFor ? (
          <a className="text-link" href={`mailto:${contact.email}?subject=${subject}&body=${body}`}>
            Open your email app to request an update ↗
          </a>
        ) : (
          "Enter your reference and we’ll prepare your status request."
        )}
      </div>
    </div>
  );
};

const CALC_FIELDS = [
  ["length", "Length (cm)", "Length"],
  ["width", "Width (cm)", "Width"],
  ["height", "Height (cm)", "Height"],
];

const Calculator = () => {
  const [v, setV] = useState({ length: "", width: "", height: "" });
  const n = (k) => Number(v[k]);
  const ready = n("length") > 0 && n("width") > 0 && n("height") > 0;
  const volume = (n("length") * n("width") * n("height")) / 1000000;
  const result = ready
    ? `Package volume: ${volume.toLocaleString("en-US", { maximumFractionDigits: 3 })} m³`
    : "Enter all three dimensions to calculate package volume.";

  return (
    <div id="calculator" className="tool-panel">
      <span className="micro">Shipment planning</span>
      <h3>Shipment size calculator</h3>
      <p>Enter dimensions in cm to get the package volume in m³.</p>
      <div className="calc-grid calc-grid-3">
        {CALC_FIELDS.map(([key, label, placeholder]) => (
          <div key={key}>
            <label htmlFor={`calc-${key}`}>{label}</label>
            <input
              id={`calc-${key}`}
              type="number"
              min="0"
              step="any"
              placeholder={placeholder}
              value={v[key]}
              onChange={(e) => setV((s) => ({ ...s, [key]: e.target.value }))}
            />
          </div>
        ))}
      </div>
      <div className="tool-result" role="status" aria-live="polite">{result}</div>
    </div>
  );
};

const Tools = ({ number = "06" }) => (
  <section id="tracking" className="tools">
    <div className="wrap">
      <div className="tools-heading">
        <div>
          <span className="micro">{number} / Functional planning tools</span>
          <h2 className="display section-heading">Plan the next move.</h2>
        </div>
        <p>Work out package volume or ask OUMU for an order update.</p>
      </div>
      <div className="tool-grid">
        <TrackOrder />
        <Calculator />
      </div>
    </div>
  </section>
);

export default Tools;
