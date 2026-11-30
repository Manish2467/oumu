// Shared site-wide data for the redesigned pages.
// Contact details are the ones that were previously hard-coded across
// Navbar, Topbar, ContactForm and ContactUsMainContent.

export const contact = {
  email: "info@oumutradings.com",
  phones: [
    { label: "China", flag: "🇨🇳", display: "(+86) 1500-1982-723", tel: "+8615001982723" },
    { label: "Germany", flag: "🇩🇪", display: "+49-162 9650322", tel: "+491629650322" },
    { label: "USA", flag: "🇺🇸", display: "+1 (512) 792-6110", tel: "+15127926110" },
  ],
  whatsapp: "8615001982723",
  location: "Yiwu, Jinhua City, Zhejiang Province",
  address:
    "Room 301, Unit 5, Building 42, Yinhai Third District, Futian Street, Yiwu City, Zhejiang Province, China",
  addressCn: "中国浙江省金华市义乌市银海三区42栋5单元301",
  hours: "Mon – Fri: 9:00am – 5:00pm",
  // Office hours in Asia/Shanghai time, used by the live "open now" indicator.
  openHour: 9,
  closeHour: 17,
};

export const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/products", label: "Products" },
  { to: "/contact", label: "Contact" },
];

export const socialLinks = [
  {
    id: "facebook",
    label: "Facebook",
    href: "https://www.facebook.com/profile.php?id=61564227556743&mibextid=wwXIfr",
  },
  { id: "instagram", label: "Instagram", href: "https://www.instagram.com/oumuinternational/" },
];

// Home page: services accordion
export const homeServices = [
  {
    title: "Product Sourcing",
    summary: "We find the right factory for your product, price and timeline.",
    body: "Share your specification and target price. We search Yiwu's 65,000+ wholesale stores and factories across China, compare offers and bring you quality products at competitive prices.",
    tags: ["Factory search", "Price comparison", "Samples"],
    service: "Product Sourcing",
  },
  {
    title: "Purchasing & Translation",
    summary: "Your voice in China — negotiation without the language barrier.",
    body: "We handle purchasing end to end and translate every conversation and contract, so nothing gets lost between you and the supplier.",
    tags: ["Negotiation", "Contracts", "Translation"],
    service: "Purchasing and Translation",
  },
  {
    title: "Inspection & Quality Control",
    summary: "Products checked against your standards before they ship.",
    body: "Thorough inspection and quality control during and after production make sure your goods meet international standards — problems are fixed at the factory, not in your warehouse.",
    tags: ["Pre-shipment checks", "Quality reports", "Certification support"],
    service: "Inspection and Quality Control",
  },
  {
    title: "Warehouse, Consolidation & Shipping",
    summary: "Mix suppliers in one container and ship it all together.",
    body: "Secure warehousing and re-packing in Yiwu. Small quantity orders with mixed items can share one container, and we manage documents, shipping and customs clearance.",
    tags: ["Mixed containers", "Re-packing", "Customs"],
    service: "Warehouse & Re-Packing",
  },
  {
    title: "Market Research",
    summary: "Know the market before you place the order.",
    body: "Insights and data on emerging market trends and pricing, so you can make informed decisions about what to source next.",
    tags: ["Trends", "Pricing insight", "Supplier landscape"],
    service: "Market Research",
  },
];

export const highlights = [
  { value: 1901, suffix: "", label: "product categories" },
  { value: 65000, suffix: "+", label: "Yiwu wholesale stores" },
  { value: 9, suffix: "", label: "industry sectors" },
];

export const pillars = [
  {
    tag: "01 / Compliance",
    title: "Import-Export Support",
    text: "Documentation, shipping and customs handled for smooth cross-border trade.",
  },
  {
    tag: "02 / People",
    title: "Dedicated Support",
    text: "A knowledgeable team guiding you through every step of the trading process.",
  },
  {
    tag: "03 / Insight",
    title: "Market Insight",
    text: "Deep understanding of global markets to uncover new opportunities.",
  },
];

// Home page: "How it works"
export const steps = [
  {
    title: "Brief",
    short: "Tell us what you need",
    text: "Share your product, quantity, target price and timeline. Our team reviews your request and comes back with a clear plan.",
    tags: ["Your requirements", "Clear plan", "Upfront pricing"],
    icon: "brief",
  },
  {
    title: "Source",
    short: "We find the right factories",
    text: "We search Yiwu's markets and factories across China, compare suppliers and negotiate on your behalf.",
    tags: ["Supplier comparison", "Negotiation", "Translation"],
    icon: "search",
  },
  {
    title: "Sample",
    short: "Approve before you commit",
    text: "Samples are collected and sent to you so you can confirm quality before placing the full order.",
    tags: ["Sample collection", "Approval", "Revisions"],
    icon: "box",
  },
  {
    title: "Inspect",
    short: "Quality checked on site",
    text: "Our team inspects goods against your requirements before anything leaves the factory.",
    tags: ["Quality control", "On-site checks", "Certification support"],
    icon: "inspect",
  },
  {
    title: "Deliver",
    short: "Door-to-door shipping",
    text: "Goods are consolidated, documented and shipped. Most in-stock products are ready to ship within a week.",
    tags: ["Mixed containers", "Customs", "Fast delivery"],
    icon: "truck",
  },
];

// Home page: detail cards
export const details = [
  {
    tag: "01 / Pricing",
    title: "Clear Pricing",
    text: "Factory prices, costs explained upfront.",
    more: "Our clear pricing models mean you understand costs before you commit — no hidden fees, no surprises.",
  },
  {
    tag: "02 / Relationships",
    title: "Strong Partnerships",
    text: "Long-term relationships that grow with you.",
    more: "We foster lasting relationships with factories and clients alike, for mutual growth and access to the best resources.",
  },
  {
    tag: "03 / Oversight",
    title: "Eyes on Every Order",
    text: "If you do 99% and miss 1%, it means nothing.",
    more: "Details are one of our six principles. We follow your order from the factory floor to the container door.",
  },
];
