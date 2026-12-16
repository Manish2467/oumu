import React, { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { contact } from "../constants/site";
import { travelRoutes } from "../constants/travel";
import { PhoneLink } from "../components/Flag";

const today = () => new Date().toISOString().slice(0, 10);

const COMMON_FIELDS = [
  { id: "brief-name", name: "name", label: "Full name *", required: true, autoComplete: "name", placeholder: "Your name" },
  { id: "brief-email", name: "email", label: "Email address *", type: "email", required: true, autoComplete: "email", placeholder: "you@company.com" },
  { id: "brief-phone", name: "phone", label: "Phone / WhatsApp", type: "tel", autoComplete: "tel", placeholder: "Optional" },
];

const SOURCING_FIELDS = [
  { id: "brief-product", name: "product", label: "Product or category", placeholder: "What would you like to source?" },
  { id: "brief-quantity", name: "quantity", label: "Estimated quantity", placeholder: "Optional" },
  { id: "brief-destination", name: "destination", label: "Destination", placeholder: "City or country" },
];

const TRAVEL_FIELDS = [
  { id: "trip-depart", name: "depart", label: "Departure date", type: "date" },
  { id: "trip-return", name: "return", label: "Return date", type: "date" },
  { id: "trip-travellers", name: "travellers", label: "Number of travellers", type: "number", min: 1, placeholder: "e.g. 2" },
  { id: "trip-cities", name: "cities", label: "Cities to visit", placeholder: "e.g. Guangzhou, Yiwu" },
  {
    id: "trip-purpose",
    name: "purpose",
    label: "Purpose of visit",
    options: ["Trade fair / exhibition", "Factory visits", "Wholesale markets", "Supplier meetings", "Not sure yet"],
  },
  { id: "trip-type", name: "tripType", label: "Trip type", options: ["Private trip", "Group trip", "Not sure yet"] },
];

// Labels used in the email body, in display order.
const LABELS = {
  phone: "Phone / WhatsApp",
  product: "Product or category",
  quantity: "Estimated quantity",
  destination: "Destination",
  depart: "Departure date",
  return: "Return date",
  travellers: "Number of travellers",
  cities: "Cities to visit",
  purpose: "Purpose of visit",
  tripType: "Trip type",
};

const TYPES = [
  { id: "sourcing", label: "Sourcing & shipping" },
  { id: "travel", label: "Business travel" },
];

const Field = ({ label, options, ...f }) => (
  <div className="field">
    <label htmlFor={f.id}>{label}</label>
    {options ? (
      <select {...f} defaultValue="">
        <option value="" disabled>Select…</option>
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    ) : (
      <input {...f} type={f.type || "text"} />
    )}
  </div>
);

/**
 * "Let's make connections." contact section.
 * The form opens the visitor's email app with the enquiry pre-written to OUMU.
 * A switch picks sourcing or business-travel questions.
 * URL params pre-fill it: ?type=travel, ?product=, ?service= (a travel route name also fills "Cities to visit").
 */
const Contact = ({ number = "08", defaultType = "sourcing" }) => {
  const [params] = useSearchParams();
  const form = useRef(null);
  const [status, setStatus] = useState("");
  const [type, setType] = useState(params.get("type") === "travel" ? "travel" : defaultType);
  const [departDate, setDepartDate] = useState("");

  useEffect(() => {
    const t = params.get("type");
    if (t === "travel" || t === "sourcing") setType(t);
  }, [params]);

  // A route ticket was clicked: make sure the travel questions are showing.
  const route = travelRoutes.find((r) => r.title === params.get("service"));
  useEffect(() => {
    if (route) setType("travel");
  }, [route]);

  // Pre-fill after the right set of fields has rendered. Values from an earlier
  // ticket click are replaced; anything the visitor typed in the message is kept.
  useEffect(() => {
    const f = form.current;
    if (!f) return;
    const product = params.get("product");
    const service = params.get("service");
    if (product && f.elements.product) f.elements.product.value = product;

    const details = f.elements.details;
    const auto = !details.value || details.dataset.auto === details.value;
    if (service && auto) {
      details.value = route
        ? `I'm interested in the ${route.title} (${route.stops.join(" → ")}).\n\n`
        : `I'm interested in: ${service}\n\n`;
      details.dataset.auto = details.value;
    }

    if (route && f.elements.cities) {
      f.elements.cities.value = route.code === "CHN" ? "" : route.stops[1];
      f.elements.purpose.value = route.purpose || "";
    }
  }, [params, type, route]);

  const onSubmit = (e) => {
    e.preventDefault();
    const v = Object.fromEntries(new FormData(e.currentTarget));
    const isTravel = type === "travel";
    const lines = [
      `Enquiry type: ${isTravel ? "Business travel to China" : "Sourcing & shipping"}`,
      `Name: ${v.name}`,
      `Email: ${v.email}`,
      ...Object.entries(LABELS)
        .filter(([key]) => v[key])
        .map(([key, label]) => `${label}: ${v[key]}`),
      "",
      v.details,
    ];
    const topic = isTravel ? `Business travel${v.cities ? ` — ${v.cities}` : ""}` : `Enquiry${v.product ? ` — ${v.product}` : ""}`;
    const subject = `${topic} from ${v.name}`;
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
    setStatus(`Your email app should open with the enquiry ready to send. If it doesn't, email ${contact.email}.`);
  };

  const isTravel = type === "travel";
  const extraFields = isTravel
    ? TRAVEL_FIELDS.map((f) =>
        f.name === "depart" ? { ...f, min: today(), onChange: (e) => setDepartDate(e.target.value) }
        : f.name === "return" ? { ...f, min: departDate || today() }
        : f
      )
    : SOURCING_FIELDS;

  return (
    <section id="contact" className="contact">
      <div className="wrap">
        <div className="contact-head">
          <div>
            <span className="micro">{number} / Connect with OUMU</span>
            <h2 className="display section-heading">
              Let&apos;s make <span>connections.</span>
            </h2>
          </div>
          <p>Tell us what you need to source, where you want to trade next, or when you want to visit China.</p>
        </div>
        <div className="contact-layout">
          <div className="contact-details">
            <span className="micro">Reach out to us</span>
            <h3>Contact information</h3>
            <p className="detail-caption">Phone</p>
            {contact.phones.map((p) => (
              <PhoneLink key={p.tel} phone={p} className="phone-link" />
            ))}
            <p className="detail-caption">Email</p>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
            <p className="detail-caption">Location</p>
            <span>{contact.location}</span>
            <p className="detail-caption">Hours</p>
            <span>{contact.hours}</span>
          </div>
          <div className="form-shell">
            <span className="micro">Inquiry area</span>
            <h3>Tell us about your request.</h3>
            <p>Send your enquiry and OUMU will follow up using the contact details you provide.</p>
            <div className="enquiry-switch" role="radiogroup" aria-label="What is your enquiry about?">
              {TYPES.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  role="radio"
                  aria-checked={type === t.id}
                  className={type === t.id ? "active" : ""}
                  onClick={() => setType(t.id)}
                >
                  {t.label}
                </button>
              ))}
            </div>
            <form ref={form} onSubmit={onSubmit}>
              <div className="fields">
                {[...COMMON_FIELDS, ...extraFields].map((f) => (
                  <Field key={f.id} {...f} />
                ))}
                <div className="field full">
                  <label htmlFor="brief-details">Your message *</label>
                  <textarea
                    id="brief-details"
                    name="details"
                    required
                    placeholder={isTravel ? "Tell us about your trip: suppliers, products or fairs you want to see" : "Tell us about your requirements"}
                  />
                </div>
              </div>
              <button className="submit-button" type="submit">
                <span>{isTravel ? "Send trip enquiry" : "Send enquiry"}</span>
                <ArrowUpRight />
              </button>
            </form>
            <p className="form-status" role="status" aria-live="polite">{status}</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
