// Content for the China–Nepal business travel offer (Business Travel page + homepage band).

const px = (id, w = 1600) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

export const travelImages = {
  // Waterfront view of Guangzhou, China (Pexels).
  header: px(25865508, 2200),
};

export const travelIntro = {
  eyebrow: "Your trusted business travel partner",
  tagline: "Explore China. Connect with Suppliers. Grow Your Business.",
  lead:
    "Your reliable partner for business travel from Nepal to China. We organize customized business trips covering Guangzhou, Yiwu, Shanghai, Chengdu, and other major commercial cities in China.",
};

export const travelServices = [
  { title: "Flights", text: "International and domestic flight arrangements." },
  { title: "Hotels", text: "Hotel booking and accommodation." },
  { title: "Transportation", text: "Airport pickup and private transportation." },
  { title: "Interpreters", text: "Business interpreters and translation assistance." },
  { title: "Market & supplier visits", text: "Wholesale market and supplier visits." },
  { title: "Factory visits & meetings", text: "Factory visits and business meetings." },
  { title: "Exhibitions & trade fairs", text: "Exhibition and trade fair visits." },
  { title: "Custom packages", text: "Customized group and private travel packages." },
];

export const travelRoutesIntro =
  "We offer flexible China travel itineraries with convenient departure and return arrangements from Kathmandu, Nepal. Choose a single-city visit or combine multiple business destinations in one journey.";

// `code` is the city's airport code, printed large on the ticket.
// `purpose` pre-selects "Purpose of visit" in the enquiry form when the ticket is clicked.
export const travelRoutes = [
  {
    title: "Guangzhou Business Tour",
    stops: ["Kathmandu", "Guangzhou", "Kathmandu"],
    code: "CAN",
    bestFor: "Canton Fair & wholesale markets",
    purpose: "Trade fair / exhibition",
  },
  {
    title: "Yiwu Business Tour",
    stops: ["Kathmandu", "Yiwu", "Kathmandu"],
    code: "YIW",
    bestFor: "Small commodities market",
    purpose: "Wholesale markets",
  },
  {
    title: "Shanghai Business Tour",
    stops: ["Kathmandu", "Shanghai", "Kathmandu"],
    code: "SHA",
    bestFor: "Exhibitions & manufacturers",
    purpose: "Trade fair / exhibition",
  },
  {
    title: "Chengdu Business Tour",
    stops: ["Kathmandu", "Chengdu", "Kathmandu"],
    code: "CTU",
    bestFor: "Western China trade hub",
    purpose: "Supplier meetings",
  },
  {
    title: "Multi-City Business Tour",
    stops: ["Kathmandu", "Your choice of cities", "Kathmandu"],
    code: "CHN",
    bestFor: "Combine several cities",
  },
];

export const ORIGIN = { city: "Kathmandu", code: "KTM" };

export const TRAVEL_PATH = "/business-travel";
