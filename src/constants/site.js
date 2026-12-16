// Shared site-wide data for the redesigned pages.
// Contact details are the ones that were previously hard-coded across
// Navbar, Topbar, ContactForm and ContactUsMainContent.

export const contact = {
  email: "info@oumutradings.com",
  phones: [
    { label: "China", flag: "cn", display: "(+86) 1500-1982-723", tel: "+8615001982723" },
    { label: "Germany", flag: "de", display: "+49-162 9650322", tel: "+491629650322" },
    { label: "USA", flag: "us", display: "+1 (512) 792-6110", tel: "+15127926110" },
  ],
  whatsapp: "8615001982723",
  location: "Yiwu, Jinhua City, Zhejiang Province",
  address:
    "Room 301, Unit 5, Building 42, Yinhai Third District, Futian Street, Yiwu City, Zhejiang Province, China",
  addressCn: "中国浙江省金华市义乌市银海三区42栋5单元301",
  hours: "Mon - Fri: 9:00am - 5:00pm (China time)",
};

export const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/products", label: "Products" },
  { to: "/business-travel", label: "Business Travel" },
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
