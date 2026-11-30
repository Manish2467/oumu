import React, { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { categories, services } from "../constants";
import { contact } from "../constants/site";
import { ArrowButton, Eyebrow } from "./ui";

const EMPTY = { name: "", email: "", phone: "", service: "", product: "", quantity: "", country: "", message: "" };

const RULES = {
  name: (v) => v.trim().length >= 2 || "Please enter your name.",
  email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) || "Please enter a valid email address.",
  service: (v) => !!v || "Please choose a service.",
  message: (v) => v.trim().length >= 10 || "Tell us a little more (at least 10 characters).",
};

const validate = (values) =>
  Object.fromEntries(
    Object.entries(RULES)
      .map(([k, rule]) => [k, rule(values[k])])
      .filter(([, r]) => r !== true)
  );

/** Live Yiwu clock with open / closed indicator. */
const YiwuClock = () => {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(t);
  }, []);
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Shanghai",
    hour: "2-digit",
    minute: "2-digit",
    weekday: "short",
  }).formatToParts(now);
  const get = (k) => parts.find((p) => p.type === k)?.value;
  const hour = Number(get("hour"));
  const open = !["Sat", "Sun"].includes(get("weekday")) && hour >= contact.openHour && hour < contact.closeHour;
  return (
    <p className="mt-8 border-t border-white/10 pt-5 text-sm text-white/60">
      Local time in Yiwu: <strong className="text-white">{get("hour")}:{get("minute")}</strong>{" "}
      <span className={`ml-1 rounded-full px-2.5 py-1 text-[11px] font-semibold ${open ? "bg-lime text-forest" : "bg-white/10 text-white"}`}>
        {open ? "Open now" : "Closed"}
      </span>
    </p>
  );
};

const Field = ({ id, label, error, children, full }) => (
  <div className={full ? "sm:col-span-2" : ""}>
    <label htmlFor={id} className="field-label">{label}</label>
    {children}
    {error && <small className="mt-1 block text-xs text-red-700">{error}</small>}
  </div>
);

/**
 * Contact block for dark sections: contact details on the left, inquiry form on the right.
 * Reads ?service= and ?product= from the URL to pre-fill the form.
 * Frontend-only: on submit it opens the visitor's email client with a pre-filled message.
 */
const ContactForm = () => {
  const [params] = useSearchParams();
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const service = params.get("service");
    const product = params.get("product");
    if (service || product) {
      setValues((v) => ({ ...v, service: service || v.service, product: product || v.product }));
    }
  }, [params]);

  const body = useMemo(
    () =>
      [
        `Name: ${values.name}`,
        `Email: ${values.email}`,
        values.phone && `Phone: ${values.phone}`,
        `Service: ${values.service}`,
        values.product && `Product category: ${values.product}`,
        values.quantity && `Estimated quantity: ${values.quantity}`,
        values.country && `Destination country: ${values.country}`,
        "",
        values.message,
      ]
        .filter((l) => l !== false && l !== undefined && l !== "")
        .join("\n") + "\n",
    [values]
  );

  const set = (k) => (e) => {
    const next = { ...values, [k]: e.target.value };
    setValues(next);
    if (touched[k]) setErrors(validate(next));
  };
  const blur = (k) => () => {
    setTouched((t) => ({ ...t, [k]: true }));
    setErrors(validate(values));
  };

  const onSubmit = (e) => {
    e.preventDefault();
    const errs = validate(values);
    setErrors(errs);
    setTouched(Object.fromEntries(Object.keys(RULES).map((k) => [k, true])));
    if (Object.keys(errs).length) {
      document.getElementById(`cf-${Object.keys(errs)[0]}`)?.focus();
      return;
    }
    const subject = `Inquiry: ${values.service}${values.product ? ` – ${values.product}` : ""}`;
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  const err = (k) => (touched[k] ? errors[k] : undefined);
  const inputCls = (k) => `field-input ${err(k) ? "is-invalid" : ""}`;

  return (
    <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
      <aside className="text-white">
        <Eyebrow light>Reach out to us</Eyebrow>
        <h3 className="mb-6 text-2xl font-medium tracking-tight">Contact Information</h3>
        <dl className="space-y-5">
          <div>
            <dt className="eyebrow eyebrow-light mb-1">Phone</dt>
            {contact.phones.map((p) => (
              <dd key={p.tel}>
                <a href={`tel:${p.tel}`} className="transition hover:text-lime">
                  <span aria-hidden="true">{p.flag}</span> {p.display}
                </a>
              </dd>
            ))}
          </div>
          <div>
            <dt className="eyebrow eyebrow-light mb-1">Email</dt>
            <dd><a href={`mailto:${contact.email}`} className="transition hover:text-lime">{contact.email}</a></dd>
          </div>
          <div>
            <dt className="eyebrow eyebrow-light mb-1">Location</dt>
            <dd>{contact.location}</dd>
          </div>
          <div>
            <dt className="eyebrow eyebrow-light mb-1">Hours</dt>
            <dd>{contact.hours} (China time)</dd>
          </div>
        </dl>
        <YiwuClock />
      </aside>

      <form onSubmit={onSubmit} noValidate className="panel relative p-5 text-ink sm:p-8 md:p-9">
        <Eyebrow className="mb-3">Inquiries</Eyebrow>
        <h3 className="text-[26px] font-medium tracking-tight">Tell us about your request.</h3>
        <p className="mt-1 text-sm text-moss">Fill in the details and we'll get back to you with a tailored quote.</p>

        <div className="my-6 grid gap-3.5 sm:grid-cols-2">
          <Field id="cf-name" label="Full name *" error={err("name")}>
            <input id="cf-name" className={inputCls("name")} value={values.name} onChange={set("name")} onBlur={blur("name")} placeholder="Your name" autoComplete="name" />
          </Field>
          <Field id="cf-email" label="Email address *" error={err("email")}>
            <input id="cf-email" type="email" className={inputCls("email")} value={values.email} onChange={set("email")} onBlur={blur("email")} placeholder="you@company.com" autoComplete="email" />
          </Field>
          <Field id="cf-phone" label="Phone number">
            <input id="cf-phone" type="tel" className="field-input" value={values.phone} onChange={set("phone")} placeholder="Optional" autoComplete="tel" />
          </Field>
          <Field id="cf-service" label="Service needed *" error={err("service")}>
            <select id="cf-service" className={inputCls("service")} value={values.service} onChange={set("service")} onBlur={blur("service")}>
              <option value="">Select a service</option>
              {services.map((s) => <option key={s.id}>{s.title}</option>)}
              <option>Market Research</option>
              <option>Other</option>
            </select>
          </Field>
          <Field id="cf-product" label="Product category">
            <select id="cf-product" className="field-input" value={values.product} onChange={set("product")}>
              <option value="">Select a category</option>
              {categories.map((c) => <option key={c.id}>{c.title}</option>)}
              {values.product && !categories.some((c) => c.title === values.product) && <option>{values.product}</option>}
              <option>Other</option>
            </select>
          </Field>
          <Field id="cf-quantity" label="Estimated quantity">
            <input id="cf-quantity" className="field-input" value={values.quantity} onChange={set("quantity")} placeholder="e.g. 500 units" />
          </Field>
          <Field id="cf-country" label="Destination country" full>
            <input id="cf-country" className="field-input" value={values.country} onChange={set("country")} placeholder="Where should it ship?" autoComplete="country-name" />
          </Field>
          <Field id="cf-message" label="Message *" error={err("message")} full>
            <textarea id="cf-message" rows={4} className={`${inputCls("message")} resize-y`} value={values.message} onChange={set("message")} onBlur={blur("message")} placeholder="Tell us more about your request…" />
          </Field>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <ArrowButton type="submit" variant="dark">Send inquiry</ArrowButton>
          <a
            href={`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(`Hi OUMU, ${values.message || "I'd like to discuss a sourcing request."}`)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline"
          >
            Or message us on WhatsApp
          </a>
        </div>

        {sent && (
          <div className="fade-in absolute inset-0 flex flex-col items-center justify-center gap-2 rounded-[14px] bg-paper p-6 text-center" role="status">
            <span className="mb-2 grid h-16 w-16 place-items-center rounded-full bg-lime text-3xl text-forest">✓</span>
            <h3 className="text-2xl font-medium">Almost there.</h3>
            <p className="max-w-sm text-sm text-moss">
              Your email app should have opened with your inquiry ready to send. If it didn't, email us at{" "}
              <a className="font-semibold text-ink underline" href={`mailto:${contact.email}`}>{contact.email}</a>.
            </p>
            <div className="mt-3 flex flex-wrap justify-center gap-2">
              <button type="button" className="btn btn-outline" onClick={() => navigator.clipboard?.writeText(body)}>
                Copy message
              </button>
              <button type="button" className="btn btn-outline" onClick={() => { setValues(EMPTY); setTouched({}); setErrors({}); setSent(false); }}>
                Start over
              </button>
            </div>
          </div>
        )}
      </form>
    </div>
  );
};

export default ContactForm;
