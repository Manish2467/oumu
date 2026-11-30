import React, { useMemo, useState } from "react";
import { contact } from "../constants/site";
import { Eyebrow } from "../components/ui";

const CONTAINERS = [
  { name: "20ft standard", cbm: 28, kg: 21700 },
  { name: "40ft standard", cbm: 58, kg: 26500 },
  { name: "40ft high cube", cbm: 68, kg: 26500 },
];

/** Order status: frontend-only, so it hands the order number to our team via WhatsApp or email. */
const OrderStatus = () => {
  const [order, setOrder] = useState("");
  const [error, setError] = useState("");
  const [ready, setReady] = useState(false);
  const msg = `Hi OUMU, could I get a status update on order ${order.trim()}?`;

  const submit = (e) => {
    e.preventDefault();
    if (order.trim().length < 3) {
      setError("Please enter the order or reference number from your OUMU confirmation.");
      setReady(false);
      return;
    }
    setError("");
    setReady(true);
  };

  return (
    <div className="panel reveal p-5 sm:p-8">
      <Eyebrow className="mb-3">Order status</Eyebrow>
      <h3 className="mb-1.5 text-[26px] font-medium tracking-tight">Track your order</h3>
      <p className="text-sm text-moss">Enter your order or reference number and we'll send you a status update.</p>
      <form onSubmit={submit} noValidate className="my-5 flex gap-2">
        <label htmlFor="order-no" className="sr-only">Order number</label>
        <input
          id="order-no"
          value={order}
          onChange={(e) => { setOrder(e.target.value); setReady(false); }}
          placeholder="Your order number"
          className={`field-input ${error ? "is-invalid" : ""}`}
          autoComplete="off"
        />
        <button type="submit" className="btn btn-dark whitespace-nowrap px-5">Track order</button>
      </form>
      <div className="min-h-[96px] border-t border-dashed border-ink/15 pt-4">
        {error && <p className="text-sm text-red-700">{error}</p>}
        {!error && !ready && <p className="text-sm text-moss">Choose how you'd like to receive your update once you've entered a number.</p>}
        {ready && (
          <div className="fade-up">
            <p className="mb-3 text-sm">
              Request an update for <strong>{order.trim()}</strong>:
            </p>
            <div className="flex flex-wrap gap-2">
              <a className="btn btn-dark px-5" target="_blank" rel="noopener noreferrer" href={`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(msg)}`}>
                via WhatsApp
              </a>
              <a className="btn btn-outline" href={`mailto:${contact.email}?subject=${encodeURIComponent(`Order status: ${order.trim()}`)}&body=${encodeURIComponent(msg)}`}>
                via Email
              </a>
            </div>
            <p className="mt-3 text-xs text-moss">We reply during office hours ({contact.hours}, China time).</p>
          </div>
        )}
      </div>
    </div>
  );
};

const NumberField = ({ id, label, value, onChange, step = 1 }) => (
  <div>
    <label htmlFor={id} className="field-label">{label}</label>
    <input id={id} type="number" min="0" step={step} value={value} onChange={(e) => onChange(e.target.value)} className="field-input" />
  </div>
);

const Calculator = () => {
  const [v, setV] = useState({ l: 60, w: 40, h: 40, kg: 12, qty: 150 });
  const set = (k) => (val) => setV((s) => ({ ...s, [k]: val }));

  const r = useMemo(() => {
    const n = (x) => Math.max(0, parseFloat(x) || 0);
    const [l, w, h, kg, qty] = [n(v.l), n(v.w), n(v.h), n(v.kg), n(v.qty)];
    const vol = ((l * w * h) / 1e6) * qty;
    const weight = kg * qty;
    const chargeable = Math.max(weight, ((l * w * h) / 6000) * qty);
    let rec;
    let fill;
    if (!vol) {
      rec = "Enter carton dimensions to get a recommendation.";
      fill = 0;
    } else if (vol < 15 && chargeable < 500) {
      rec = <><strong>Air freight or LCL</strong> — a small shipment; air is the fastest option.</>;
      fill = vol / 28;
    } else if (vol < 15) {
      rec = <><strong>LCL (shared container)</strong> — you pay only for {vol.toFixed(1)} m³.</>;
      fill = vol / 28;
    } else {
      const c = CONTAINERS.find((x) => vol <= x.cbm && weight <= x.kg);
      if (c) {
        fill = vol / c.cbm;
        rec = <><strong>{c.name} (FCL)</strong> — about {Math.round(fill * 100)}% full.</>;
      } else {
        const count = Math.ceil(Math.max(vol / 68, weight / 26500));
        fill = 1;
        rec = <><strong>{count} × 40ft high cube</strong> — your cargo exceeds a single container.</>;
      }
    }
    return { vol, weight, chargeable, rec, fill: Math.min(fill, 1) };
  }, [v]);

  return (
    <div className="panel reveal p-5 sm:p-8">
      <Eyebrow className="mb-3">Freight estimate</Eyebrow>
      <h3 className="mb-1.5 text-[26px] font-medium tracking-tight">Shipment size calculator</h3>
      <p className="text-sm text-moss">Work out volume, weight and the right container for your cargo.</p>
      <div className="my-5 grid grid-cols-2 gap-3">
        <NumberField id="c-l" label="Carton length (cm)" value={v.l} onChange={set("l")} />
        <NumberField id="c-w" label="Carton width (cm)" value={v.w} onChange={set("w")} />
        <NumberField id="c-h" label="Carton height (cm)" value={v.h} onChange={set("h")} />
        <NumberField id="c-kg" label="Weight / carton (kg)" value={v.kg} onChange={set("kg")} step={0.1} />
        <div className="col-span-2">
          <label htmlFor="c-qty" className="field-label">Number of cartons: <strong className="text-ink">{Number(v.qty).toLocaleString()}</strong></label>
          <input id="c-qty" type="range" min="1" max="2000" value={v.qty} onChange={(e) => set("qty")(e.target.value)} className="w-full" />
        </div>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {[
          ["Total volume", `${r.vol.toFixed(2)} m³`],
          ["Total weight", `${Math.round(r.weight).toLocaleString()} kg`],
          ["Chargeable (air)", `${Math.round(r.chargeable).toLocaleString()} kg`],
        ].map(([k, val]) => (
          <div key={k} className="rounded-[10px] bg-cream p-3">
            <span className="block text-[11px] text-moss">{k}</span>
            <strong className="text-base tracking-tight sm:text-lg">{val}</strong>
          </div>
        ))}
      </div>
      <div className="mt-4">
        <div className="h-2.5 overflow-hidden rounded-full bg-cream">
          <span className="block h-full rounded-full bg-forest transition-[width] duration-500 ease-out" style={{ width: `${r.fill * 100}%` }} />
        </div>
        <p className="mt-2.5 text-sm">{r.rec}</p>
        <p className="mt-1 text-xs text-moss">Estimates only — we'll confirm the best option in your quote.</p>
      </div>
    </div>
  );
};

const PlanningTools = () => (
  <section id="tools" className="section-y bg-cream pt-0">
    <div className="container-x">
      <Eyebrow>06 / Shipment planning tools</Eyebrow>
      <div className="mb-14 grid items-end gap-5 md:grid-cols-[1fr_auto]">
        <h2 className="reveal h-display">Plan the next<br />move.</h2>
        <p className="max-w-xs text-moss">Check on an order or size up a shipment — no sign-up needed.</p>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <OrderStatus />
        <Calculator />
      </div>
    </div>
  </section>
);

export default PlanningTools;
