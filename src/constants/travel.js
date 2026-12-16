// Content for the China–Nepal business travel offer (Business Travel page + homepage band).

const px = (id, w = 1600) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

export const travelImages = {
  // Waterfront view of Guangzhou, China (Pexels).
  header: px(25865508, 2200),
  // An urban Asian city at night (Pexels).
  band: px(14230237, 1400),
};

export const travelIntro = {
  eyebrow: "Your trusted business travel partner",
  tagline: "Explore China. Connect with Suppliers. Grow Your Business.",
  lead:
    "Your reliable partner for business travel from Nepal to China. We organize customized business trips covering Guangzhou, Yiwu, Shanghai, Chengdu, and other major commercial cities in China.",
  body:
    "Whether you are an individual importer, a business group, or a company looking for a premium private travel experience, we make your China business journey convenient, comfortable, and productive.",
};

export const travelAudience = [
  "Importers",
  "Wholesalers",
  "Traders",
  "Factory owners",
  "First-time buyers",
  "Business groups",
];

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

export const travelRoutes = [
  { title: "Guangzhou Business Tour", stops: ["Kathmandu", "Guangzhou", "Kathmandu"] },
  { title: "Yiwu Business Tour", stops: ["Kathmandu", "Yiwu", "Kathmandu"] },
  { title: "Shanghai Business Tour", stops: ["Kathmandu", "Shanghai", "Kathmandu"] },
  { title: "Chengdu Business Tour", stops: ["Kathmandu", "Chengdu", "Kathmandu"] },
  { title: "Multi-City Business Tour", stops: ["Kathmandu", "Your choice of cities", "Kathmandu"] },
];

export const TRAVEL_PATH = "/business-travel";

/** Link to the Business Travel page's contact form, pre-filled with the chosen topic. */
export const travelEnquiry = (topic = "Business travel to China") =>
  `${TRAVEL_PATH}?service=${encodeURIComponent(topic)}#contact`;
