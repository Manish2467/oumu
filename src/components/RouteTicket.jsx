import { Link } from "react-router-dom";
import { Plane } from "lucide-react";
import { ORIGIN } from "../constants/travel";
import { useEnquiryLink } from "../utils/enquiry";

const pad = (n) => String(n).padStart(2, "0");

/** One travel route drawn as an airline boarding pass: main ticket + tear-off stub. */
const RouteTicket = ({ route, index }) => {
  const destination = route.stops[1];
  const isMulti = route.code === "CHN";
  const enquiry = useEnquiryLink();

  return (
    <Link
      to={enquiry({ type: "travel", service: route.title })}
      className="ticket reveal group"
      aria-label={`${route.title}: ${route.stops.join(" to ")}. Enquire about this route.`}
    >
      <div className="ticket-main">
        <div className="ticket-head">
          <span className="ticket-brand">OU<b>MU</b> Business Travel</span>
          <span className="ticket-label">Boarding pass · Route {pad(index + 1)}</span>
        </div>

        <div className="ticket-route">
          <div>
            <span className="ticket-label">From</span>
            <strong className="ticket-code">{ORIGIN.code}</strong>
            <span className="ticket-city">{ORIGIN.city}</span>
          </div>
          <div className="ticket-path" aria-hidden="true">
            <Plane />
          </div>
          <div className="text-right">
            <span className="ticket-label">To</span>
            <strong className="ticket-code">{route.code}</strong>
            <span className="ticket-city">{isMulti ? "Multi-city" : destination}</span>
          </div>
        </div>

        <dl className="ticket-fields">
          <div>
            <dt className="ticket-label">Tour</dt>
            <dd>{route.title}</dd>
          </div>
          <div>
            <dt className="ticket-label">Best for</dt>
            <dd>{route.bestFor}</dd>
          </div>
          <div>
            <dt className="ticket-label">Return</dt>
            <dd>{ORIGIN.code}</dd>
          </div>
        </dl>
      </div>

      <div className="ticket-stub">
        <span className="ticket-label">Route</span>
        <strong className="ticket-stub-no">{pad(index + 1)}</strong>
        <span className="ticket-stub-codes">
          {ORIGIN.code} ⇄ {route.code}
        </span>
        <span className="ticket-barcode" aria-hidden="true" />
        <span className="ticket-cta">Enquire →</span>
      </div>
    </Link>
  );
};

export default RouteTicket;
