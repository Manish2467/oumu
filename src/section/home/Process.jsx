import React from "react";
import { ClipboardList, PackageCheck, ScanSearch, Search, Truck } from "lucide-react";

const steps = [
  { Icon: ClipboardList, title: "Brief", text: "Tell us what you need." },
  { Icon: Search, title: "Source", text: "We compare suppliers." },
  { Icon: PackageCheck, title: "Sample", text: "Approve before you commit." },
  { Icon: ScanSearch, title: "Inspect", text: "Nothing ships unchecked.", highlight: true },
  { Icon: Truck, title: "Deliver", text: "Warehouse to your door." },
];

const Process = () => (
  <section id="process" className="process" aria-labelledby="process-title">
    <div className="wrap">
      <span className="eyebrow">How we work / From brief to delivery</span>
      <h2 id="process-title" className="display section-heading">
        How it <em>works.</em>
      </h2>
      <div className="process-grid">
        {steps.map(({ Icon, title, text, highlight }, i) => (
          <article key={title} className={`process-card ${highlight ? "highlight" : ""}`}>
            <span className="step-number">{String(i + 1).padStart(2, "0")}</span>
            <Icon aria-hidden="true" />
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export default Process;
