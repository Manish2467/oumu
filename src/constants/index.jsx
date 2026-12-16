import {
  HiOutlineDocumentText,
  HiOutlineSupport,
  HiOutlineChartBar,
  HiOutlineCurrencyDollar,
  HiOutlineUsers,
} from "react-icons/hi";
import { FaLeaf } from "react-icons/fa";

import heroImage from "../assets/hero.png";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaClock,
} from "react-icons/fa";

import {
  FaShippingFast,
  FaFileInvoice,
  FaClipboardCheck,
  FaPlane,
} from "react-icons/fa";
import { MdOutlineLocalShipping, MdOutlineTranslate } from "react-icons/md";
import { RiShoppingBagLine } from "react-icons/ri";
import { GiCardExchange } from "react-icons/gi";
import { HiOutlineClipboardList } from "react-icons/hi";
import { BsFillEnvelopeOpenFill } from "react-icons/bs";

import {
  FaIndustry,
  FaHome,
  FaHeartbeat,
  FaTshirt,
  FaFutbol,
  FaTools,
  FaCog,
  FaBolt,
  FaStethoscope,
} from "react-icons/fa";

import {
  smartphone,
  earbuds,
  riceCooker,
  cookware,
  ledBulb,
  backpack,
  waterBottle,
  beautyProducts,
  electronics,
  hardware,
  healthCare,
  heavyEquipment,
  homeDecor,
  industrialPlant,
  resource1,
  resource2,
  resource3,
  resource4,
  resource5,
  resource6,
  sports,
  surgical,
  solarPanel2,
} from "../assets";

import {
  FaRegLightbulb,
  FaTasks,
  FaHandshake,
  FaChartLine,
  FaCheckCircle,
  FaSearch,
} from "react-icons/fa";

import {
  CheckBadgeIcon,
  CurrencyDollarIcon,
  ShieldCheckIcon,
  ChartBarIcon,
} from "@heroicons/react/24/solid";

export const categories = [
  { id: "industrial-plant", title: "Industrial Plant" },
  { id: "home-decor", title: "Home Decor" },
  { id: "health-care", title: "Health Care" },
  { id: "fashion-beauty", title: "Fashion & Beauty Products" },
  { id: "sports-entertainment", title: "Sports & Entertainment" },
  { id: "hardware", title: "Hardware" },
  { id: "heavy-machinery", title: "Heavy Machinery & Equipment" },
  { id: "electrical-electronics", title: "Electrical & Electronics" },
  { id: "surgical-medical", title: "Surgical & Medical Tools" },
];

export const categoryBackgrounds = {
  "industrial-plant": industrialPlant,
  "home-decor": homeDecor,
  "health-care": healthCare,
  "fashion-beauty": beautyProducts,
  "sports-entertainment": sports,
  "hardware": hardware,
  "heavy-machinery": heavyEquipment,
  "electrical-electronics": electronics,
  "surgical-medical": surgical,
};

export const categoriesProducts = {
  "industrial-plant": [
    { id: 1, name: "Hydraulic Press" },
    { id: 2, name: "Conveyor Belt" },
    { id: 3, name: "Cooling Tower" },
    { id: 4, name: "Cement Mixers" },
    { id: 5, name: "Steel Fabrication Machines" },
    { id: 6, name: "Industrial HVAC Systems" },
    { id: 7, name: "CNC Machines" },
    { id: 8, name: "Automated Conveyor Systems" },
    { id: 9, name: "Metal & Metallurgy Machinery" },
    { id: 10, name: "Packaging Machines" },
    { id: 11, name: "Paper Production Machinery" },
    { id: 12, name: "Pharmaceutical Machinery" },
    { id: 13, name: "Plastic & Rubber Machinery" },
    { id: 14, name: "Printing Machines" },
    { id: 15, name: "Woodworking Machinery" },
    { id: 16, name: "Engineering & Construction Machinery" },
    { id: 17, name: "Energy & Mineral Equipment" },
    { id: 18, name: "Refrigeration & Heat Exchange Equipment" },
    { id: 19, name: "Used Machinery & Equipment" },
    { id: 20, name: "Industry Laser Equipment" }
  ],
  "home-decor": [
    { id: 1, name: "Bakeware" },
    { id: 2, name: "Barware" },
    { id: 3, name: "Bathroom Products" },
    { id: 4, name: "Cooking Tools" },
    { id: 5, name: "Cookware" },
    { id: 6, name: "Garden Supplies" },
    { id: 7, name: "Home Storage & Organization" },
    { id: 8, name: "Tableware" },
    { id: 10, name: "Dinnerware" },
    { id: 11, name: "Drinkware" },
    { id: 12, name: "Antique Furniture" },
    { id: 13, name: "Bamboo Furniture" },
    { id: 14, name: "Plastic Furniture" },
    { id: 15, name: "Folding Furniture" },
    { id: 16, name: "Indoor Lighting" },
    { id: 17, name: "LED Lighting" },
    { id: 18, name: "Lighting Bulbs & Tubes" },
    { id: 19, name: "Professional Lighting" },
    { id: 20, name: "Ceiling Lights" },
  ],
  "health-care": [
    { id: 1, name: "Animal Extract" },
    { id: 2, name: "Plant Extracts" },
    { id: 3, name: "Body Weight" },
    { id: 4, name: "Health Care Supplement" },
    { id: 5, name: "Health Care Supplies" },
    { id: 6, name: "Crude Medicine" },
    { id: 7, name: "Prepared Drugs In Pieces" },
    { id: 8, name: "Traditional Patented Medicines" },
    { id: 10, name: "Body Fluid-Processing & Circulation Devices" },
    { id: 11, name: "Physical Therapy Equipments" },
    { id: 12, name: "Radiology Equipment & Accessories" },
    { id: 13, name: "Emergency & Clinics Apparatuses" },
    { id: 14, name: "Breast Care" },
    { id: 15, name: "Men Care" },
    { id: 16, name: "Nail Supplies" },
    { id: 17, name: "Hair Salon Equipment" },
    { id: 18, name: "Sanitary Paper" },
    { id: 19, name: "Skin Care Tool" },
    { id: 20, name: "Weight Loss" },
  ],
  "fashion-beauty": [
    { id: 1, name: "Belt Accessories" },
    { id: 2, name: "Belts" },
    { id: 3, name: "Headwear" },
    { id: 4, name: "Neckwear" },
    { id: 5, name: "Scarf, Hat & Glove Sets" },
    { id: 6, name: "Hats & Caps" },
    { id: 7, name: "Genuine Leather Belts" },
    { id: 8, name: "Leather Gloves & Mittens" },
    { id: 10, name: "Scarves & Shawls" },
    { id: 11, name: "Hair Accessories" },
    { id: 12, name: "Belt Buckles" },
    { id: 13, name: "PU Belts" },
    { id: 14, name: "Belt Chains" },
    { id: 15, name: "Metal Belts" },
    { id: 16, name: "Suspenders" },
    { id: 17, name: "Baby Care" },
    { id: 18, name: "Hair Care" },
    { id: 19, name: "Makeup" },
    { id: 20, name: "Skin Care" },
  ],
  "sports-entertainment": [
    { id: 1, name: "Amusement Park" },
    { id: 2, name: "Artificial Grass & Sports Flooring" },
    { id: 3, name: "Fitness & Body Building" },
    { id: 4, name: "Gambling" },
    { id: 5, name: "Golf" },
    { id: 6, name: "Indoor Sports" },
    { id: 7, name: "Musical Instruments" },
    { id: 8, name: "Outdoor Sports" },
    { id: 10, name: "Sports Gloves" },
    { id: 11, name: "Sports Safety" },
    { id: 12, name: "Sports Souvenirs" },
    { id: 13, name: "Team Sports" },
    { id: 14, name: "Tennis" },
    { id: 15, name: "Water Sports" },
    { id: 16, name: "Winter Sports" },
    { id: 17, name: "Camping & Hiking" },
    { id: 18, name: "Scooters" },
    { id: 19, name: "Gym Equipment" },
    { id: 20, name: "Swimming & Diving" },
  ],
  "hardware": [
    { id: 1, name: "Abrasive Tools" },
    { id: 2, name: "Abrasives" },
    { id: 3, name: "Brackets" },
    { id: 4, name: "Chains" },
    { id: 5, name: "Clamps" },
    { id: 6, name: "Fasteners" },
    { id: 7, name: "Hardware Stock" },
    { id: 8, name: "Hooks" },
    { id: 10, name: "Mould Design & Processing Services" },
    { id: 11, name: "Springs" },
    { id: 12, name: "Bolts" },
    { id: 13, name: "Screws" },
    { id: 14, name: "Nuts" },
    { id: 15, name: "Nails" },
    { id: 16, name: "Anchors" },
    { id: 17, name: "Rivets" },
    { id: 18, name: "Washers" },
    { id: 19, name: "Hand Tools" },
    { id: 20, name: "Power Tools" },
  ],
  "heavy-machinery": [
    { id: 1, name: "Agriculture Machinery & Equipment" },
    { id: 2, name: "General Industrial Equipment" },
    { id: 3, name: "Plastic & Rubber Machinery" },
    { id: 4, name: "Apparel & Textile Machinery" },
    { id: 5, name: "Home Product Making Machinerys" },
    { id: 6, name: "Building Material Machinery" },
    { id: 7, name: "Industry Laser Equipment" },
    { id: 8, name: "Refrigeration & Heat Exchange Equipment" },
    { id: 10, name: "Machine Tool Equipment" },
    { id: 11, name: "Chemical Machinery & Equipment" },
    { id: 12, name: "Electronic Products Machinery" },
    { id: 13, name: "Food & Beverage Machinery" },
    { id: 14, name: "Gate Valves" },
    { id: 15, name: "Motor Parts" },
    { id: 16, name: "Motors" },
    { id: 17, name: "Vacuum Valves" },
    { id: 18, name: "Pumps & Parts" },
    { id: 19, name: "Pneumatic & Hydraulic" },
    { id: 20, name: "Solenoid Valves" },
  ],
  "electrical-electronics": [
    { id: 1, name: "Batteries" },
    { id: 2, name: "Circuit Breakers" },
    { id: 3, name: "Connectors & Terminals" },
    { id: 4, name: "Contactors" },
    { id: 5, name: "Electrical Plugs & Sockets" },
    { id: 6, name: "Electronic & Instrument Enclosures" },
    { id: 7, name: "Fuse Components" },
    { id: 8, name: "Fuses" },
    { id: 9, name: "Generators" },
    { id: 10, name: "Power Accessories" },
    { id: 11, name: "Power Distribution Equipment" },
    { id: 12, name: "Power Supplies" },
    { id: 13, name: "Relays" },
    { id: 14, name: "Switches" },
    { id: 15, name: "Transformers" },
    { id: 16, name: "Wires, Cables & Cable Assemblies" },
    { id: 17, name: "Wiring Accessories" },
    { id: 18, name: "Solar Cells, Solar Panel" },
    { id: 19, name: "Insulation Materials & Elements" },
    { id: 20, name: "Integrated Circuits" },
  ],
  "surgical-medical": [
    { id: 1, name: "Surgical Instrument" },
    { id: 2, name: "Medical Consumable" },
    { id: 3, name: "Sterilization Equipments" },
    { id: 4, name: "Clinical Analytical Instruments" },
    { id: 5, name: "Dental Equipment" },
    { id: 6, name: "Emergency & Clinics Apparatuses" },
    { id: 7, name: "General Assay & Diagnostic Apparatuses" },
    { id: 8, name: "Implants & Interventional Materials" },
    { id: 9, name: "Medical Cryogenic Equipments" },
    { id: 10, name: "Medical Software" },
    { id: 11, name: "Physical Therapy Equipments" },
    { id: 12, name: "Radiology Equipment & Accessories" },
    { id: 13, name: "Ultrasonic, Optical, Electronic Equipment" },
    { id: 14, name: "Ward Nursing Equipments" },
    { id: 15, name: "Veterinary Instrument" },
    { id: 16, name: "Body Fluid-Processing & Circulation Devices" },
    { id: 17, name: "Equipments of Traditional Chinese Medicine" },
    { id: 18, name: "Traditional Patented Medicines" },
    { id: 19, name: "Prepared Drugs In Pieces" },
    { id: 20, name: "Health Care Supplies" },
  ],
};

// Products page carousel: everyday products with a large market in Nepal.
// Photos in assets/Products (smartphone, earbuds, rice_cooker, cookware, led_bulb, backpack,
// water_bottle) are from Unsplash under the Unsplash License — see assets/Products/CREDITS.md.
// fit "cover" fills the frame; "contain" shows the whole (tall) photo over a blurred fill.
export const productShowcase = [
  { src: smartphone, name: "Smartphones", category: "Mobile & Accessories", fit: "cover" },
  { src: riceCooker, name: "Rice cookers", category: "Home Appliances", fit: "cover" },
  { src: earbuds, name: "Wireless earbuds", category: "Mobile & Accessories", fit: "cover" },
  { src: cookware, name: "Cookware & steamers", category: "Kitchenware", fit: "contain" },
  { src: ledBulb, name: "LED bulbs", category: "Lighting", fit: "cover" },
  { src: backpack, name: "Backpacks & school bags", category: "Bags", fit: "cover" },
  { src: waterBottle, name: "Steel water bottles", category: "Household", fit: "cover" },
  { src: solarPanel2, name: "Solar panels", category: "Solar Energy", fit: "cover" },
];

export const productDetails = [
  {
    icon: CheckBadgeIcon,
    title: "Premium Quality Assurance",
    description:
      "Rigorous quality control processes ensuring international standards compliance",
  },
  {
    icon: CurrencyDollarIcon,
    title: "Cost Efficiency",
    description:
      "Direct factory pricing with no middleman markup, maximizing your profit margins",
  },
  {
    icon: ShieldCheckIcon,
    title: "Certified Materials",
    description:
      "All products meet international safety and environmental certifications",
  },
  {
    icon: ChartBarIcon,
    title: "Market-Adaptive Pricing",
    description:
      "Competitive pricing models tailored to different market requirements",
  },
];

export const corePrinciples = [
  {
    title: "SIMPLIFY",
    description:
      "If a problem can be solved in one sentence, never use two sentences. Efficiency is our core factor",
    icon: <FaRegLightbulb className=" text-3xl" />,
  },
  {
    title: "PRIORITIZATION",
    description:
      "Always know in your mind what you should do most at the moment, and don’t let other things affect your rhythm easily.",
    icon: <FaTasks className=" text-3xl" />,
  },
  {
    title: "WIN-WIN",
    description:
      "No company can handle all clients, so we only fully support the 'right' clients and achieve mutual success.",
    icon: <FaHandshake className=" text-3xl" />,
  },
  {
    title: "EFFICIENCY",
    description:
      "There are always ways to achieve more by doing or investing less. If you can do it more efficiently – Why not try?",
    icon: <FaChartLine className=" text-3xl" />,
  },
  {
    title: "RESPONSIBLE",
    description:
      "What is right is right, what is wrong is wrong, there is no excuse.",
    icon: <FaCheckCircle className=" text-3xl" />,
  },
  {
    title: "DETAILS",
    description:
      "If you do 99% of it and screw up the other 1%, that means nothing .",
    icon: <FaSearch className=" text-3xl" />,
  },
];

export const items = [
  {
    icon: "🌐",
    title: "One-Stop Shopping",
    description: "Access commodities in over 1,901 categories under one roof.",
  },
  {
    icon: "🏷️",
    title: "Factory Prices",
    description: "Get the best prices directly from Yiwu’s wholesale markets.",
  },
  {
    icon: "📦",
    title: "Flexible Orders",
    description:
      "Accept small quantity orders with mixed items in one container.",
  },
  {
    icon: "🚚",
    title: "Fast Delivery",
    description: "Quick delivery within a week for most in-stock products.",
  },
];

export const products = [
  {
    id: 1,
    icon: <FaIndustry size={28} />,
    title: "Industrial Plant",
    description:
      "We offer sourcing of high-quality industrial plants and equipment to enhance your production capabilities.",
    specificBg: industrialPlant,
  },
  {
    id: 2,
    icon: <FaHome size={28} />,
    title: "Home Decor",
    description:
      "Discover elegant and modern home decor items that add a touch of sophistication to any space.",
    specificBg: homeDecor,
  },
  {
    id: 3,
    icon: <FaHeartbeat size={28} />,
    title: "Health Care",
    description:
      "Providing access to the latest healthcare products to ensure quality care and well-being.",
    specificBg: healthCare,
  },
  {
    id: 4,
    icon: <FaTshirt size={28} />,
    title: "Fashion & Beauty Products",
    description:
      "Explore a wide range of stylish apparel and beauty products for every occasion.",
    specificBg: beautyProducts,
  },
  {
    id: 5,
    icon: <FaFutbol size={28} />,
    title: "Sports & Entertainment",
    description:
      "Sourcing innovative products for sports and entertainment, catering to enthusiasts worldwide.",
    specificBg: sports,
  },
  {
    id: 6,
    icon: <FaTools size={28} />,
    title: "Hardware",
    description:
      "High-quality hardware tools and accessories to support construction and repair needs.",
    specificBg: hardware,
  },
  {
    id: 7,
    icon: <FaCog size={28} />,
    title: "Heavy Machinery & Equipment",
    description:
      "Offering a variety of heavy machinery to support large-scale industrial projects.",
    specificBg: heavyEquipment,
  },
  {
    id: 8,
    icon: <FaBolt size={28} />,
    title: "Electrical & Electronics",
    description:
      "Get access to advanced electrical components and electronic devices for various applications.",
    specificBg: electronics,
  },
  {
    id: 9,
    icon: <FaStethoscope size={28} />,
    title: "Surgical & Medical Tools",
    description:
      "Supplying state-of-the-art surgical instruments and medical tools to ensure precision and care.",
    specificBg: surgical,
  },
];

export const services = [
  {
    id: 1,
    title: "Import & Export",
    description:
      "Comprehensive solutions for all your import and export needs, ensuring smooth operations across borders.",
    icon: <FaShippingFast size={30} />,
  },
  {
    id: 2,
    title: "Document and Shipping",
    description:
      "Efficient management of documentation and shipping processes to streamline your business operations.",
    icon: <FaFileInvoice size={30} />,
  },
  {
    id: 3,
    title: "Customs",
    description:
      "Expert customs services to handle all clearance procedures and avoid unnecessary delays.",
    icon: <MdOutlineLocalShipping size={30} />,
  },
  {
    id: 4,
    title: "Purchasing and Translation",
    description:
      "End-to-end purchasing services combined with accurate translation to ensure smooth international trade.",
    icon: <MdOutlineTranslate size={30} />,
  },
  {
    id: 5,
    title: "Carrying",
    description:
      "Reliable carrying services tailored to meet your transportation and logistical requirements.",
    icon: <RiShoppingBagLine size={30} />,
  },
  {
    id: 6,
    title: "Product Sourcing",
    description:
      "Professional product sourcing services to help you find quality products at competitive prices.",
    icon: <GiCardExchange size={30} />,
  },
  {
    id: 7,
    title: "Inspection and Quality Control",
    description:
      "Thorough inspection and quality control services to ensure your products meet international standards.",
    icon: <HiOutlineClipboardList size={30} />,
  },
  {
    id: 8,
    title: "Warehouse & Re-Packing",
    description:
      "Secure warehousing and repacking solutions to optimize your inventory and reduce costs.",
    icon: <FaClipboardCheck size={30} />,
  },
  {
    id: 9,
    title: "Invitation Letter Issue",
    description:
      "Quick and reliable issuance of invitation letters to facilitate your business travel needs.",
    icon: <BsFillEnvelopeOpenFill size={30} />,
  },
  {
    id: 10,
    title: "Business Travel to China",
    description:
      "Flights, hotels, transport, interpreters and factory or market visits, organized for your trip from Kathmandu to China and back.",
    icon: <FaPlane size={30} />,
    to: "/business-travel",
  },
];

export const resourceImages = [
  { id: 1, imgSrc: resource1, alt: "Resource 1" },
  { id: 2, imgSrc: resource2, alt: "Resource 2" },
  { id: 3, imgSrc: resource3, alt: "Resource 3" },
  { id: 4, imgSrc: resource4, alt: "Resource 4" },
  { id: 5, imgSrc: resource5, alt: "Resource 5" },
  { id: 6, imgSrc: resource6, alt: "Resource 6" },
];

export const cardDetails = [
  {
    icon: HiOutlineDocumentText,
    title: "Seamless Import-Export Solutions",
    description:
      "Experience hassle-free trading as we manage the complexities of import-export logistics, ensuring timely and efficient delivery of your products.",
    bgColor: "bg-white",
  },
  {
    icon: HiOutlineSupport,
    title: "Dedicated Client Support",
    description:
      "Our knowledgeable team is available to assist you, guiding you through the entire trading process and addressing any concerns you may have.",
    bgColor: "bg-blue-100",
  },
  {
    icon: HiOutlineChartBar,
    title: "Market Expansion Expertise",
    description:
      "Leverage our deep understanding of the global market to identify new opportunities that will elevate your business to new heights.",
    bgColor: "bg-white",
  },
  {
    icon: HiOutlineCurrencyDollar,
    title: "Transparent Pricing Structures",
    description:
      "Our clear pricing models ensure you understand costs upfront, allowing you to make informed decisions without hidden fees.",
    bgColor: "bg-blue-100",
  },
  {
    icon: HiOutlineUsers,
    title: "Building Strong Partnerships",
    description:
      "We foster long-term relationships with our partners, ensuring mutual growth and access to the best resources available.",
    bgColor: "bg-white",
  },
  {
    icon: FaLeaf,
    title: "Sustainable Practices",
    description:
      "OUMU is committed to environmentally sustainable solutions, integrating eco-friendly practices into our operations to benefit the planet.",
    bgColor: "bg-blue-100",
  },
];

export const aboutUs = [
  {
    id: 1,
    title: "Our Services",
    description:
      "We facilitate seamless connections with reliable Chinese partners to elevate your business growth.",
    icon: createSvgIcon("M8 16l-4-4m0 0l4-4m-4 4h16m-8-4v12"),
  },
  {
    id: 2,
    title: "Client Support",
    description:
      "Our dedicated team is here to guide you through every step of the import-export journey.",
    icon: createSvgIcon(
      "M14.746 15.314a3.745 3.745 0 110-7.487m0 7.487c-.633.023-1.253.096-1.85.217m1.85-.217A3.748 3.748 0 1018.6 6.176m-3.854 9.138A5.253 5.253 0 016 15.39M18.6 6.176a9.553 9.553 0 01.342 6.368"
    ),
  },
  {
    id: 3,
    title: "Global Sourcing",
    description:
      "We connect you with top-tier manufacturers to source high-quality products efficiently and cost-effectively.",
    icon: createSvgIcon("M12 4v16m8-8H4"),
  },
  {
    id: 4,
    title: "Partnering for Success",
    description:
      "We build lasting partnerships with our clients to ensure mutual growth and success in global trade.",
    icon: createSvgIcon("M5 3v12l5-5 5 5V3"),
  },
  // New Section 1: Market Research
  {
    id: 5,
    title: "Market Research",
    description:
      "We provide insights and data to help you understand emerging market trends and make informed business decisions.",
    icon: createSvgIcon("M12 6v6m0 0l4-4m-4 4l-4-4"),
  },
  // New Section 2: Supply Chain Optimization
  {
    id: 6,
    title: "Supply Chain Optimization",
    description:
      "Our solutions help streamline your supply chain to reduce costs and improve efficiency.",
    icon: createSvgIcon("M4 12l4-4m0 0l4 4m-4-4v8"),
  },
];

function createSvgIcon(path) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      className="h-6 w-6"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
        d={path}
      />
    </svg>
  );
}

export const testimonials = [
  {
    id: 1,
    message:
      "OUMU transformed our sourcing process, connecting us effortlessly with reliable manufacturers in China. Their expertise was crucial in securing quality products at competitive prices, which greatly enhanced our business operations!",
    name: "Sarah Thompson",
    position: "Operations Manager",
    profileImg: heroImage,
    rating: 5,
  },
  {
    id: 2,
    message:
      "The professional support from OUMU has been exemplary. They guided us through every step of the process, ensuring we felt confident in our decisions and transactions. Highly recommend for any business looking to expand!",
    name: "Daniel Chen",
    position: "Import Specialist",
    profileImg: heroImage,
    rating: 5,
  },
  {
    id: 3,
    message:
      "Working with OUMU has been a game-changer for us. Their ability to connect us with top-tier manufacturers and their transparent communication made the process seamless and stress-free!",
    name: "Jessica Liu",
    position: "Business Owner",
    profileImg: heroImage,
    rating: 5,
  },
];

export const helpfulLinks = [
  { text: "Home", link: "/" },
  { text: "About Us", link: "/about" },
  { text: "Our Services", link: "/services" },
  { text: "Our Products", link: "/products" },
  { text: "Get in Touch", link: "/contact" },
];

export const contactInfo = [
  { text: "(+86) 1500-1982-723", icon: FaPhoneAlt },
  { text: "info@oumutradings.com", icon: FaEnvelope },
  { text: "Yiwu, Jinhua City, Zhejiang Province", icon: FaMapMarkerAlt },
  { text: "Mon - Fri: 9:00am - 5:00pm", icon: FaClock },
];

export const socialMediaIcons = [
  {
    id: "facebook",
    link: "https://www.facebook.com/profile.php?id=61564227556743&mibextid=wwXIfr",
    icon: "FaFacebookF",
    hoverColor: "hover:bg-blue-500",
  },
  {
    id: "x",
    link: "#",
    icon: "X",
    hoverColor: "hover:bg-black",
  },
  {
    id: "instagram",
    link: "https://www.instagram.com/oumuinternational/",
    icon: "FaInstagram",
    hoverColor: "hover:bg-pink-500",
  },
  {
    id: "linkedin",
    link: "#",
    icon: "FaLinkedinIn",
    hoverColor: "hover:bg-blue-700",
  },
];

