import { useLocation } from "react-router-dom";

/**
 * Links to the enquiry form on the page the visitor is already on, so filling it in
 * never sends them to another page. Every page renders the <Contact /> form (#contact).
 *
 *   const enquiry = useEnquiryLink();
 *   <Link to={enquiry({ service: "Product Sourcing" })}>Enquire</Link>
 *
 * Supported params (read by <Contact />): type ("travel" | "sourcing"), service, product.
 */
export const useEnquiryLink = () => {
  const { pathname } = useLocation();
  return (params = {}) => {
    const query = new URLSearchParams(Object.entries(params).filter(([, v]) => v)).toString();
    return `${pathname}${query ? `?${query}` : ""}#contact`;
  };
};
