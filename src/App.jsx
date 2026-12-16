import React, { useEffect } from "react";
import { BrowserRouter as Router, Route, Routes, useLocation } from "react-router-dom";
import { Header } from "./section";
import RouteEffects from "./components/RouteEffects";
import { AboutUs, BusinessTravelPage, ContactUsPage, HomePage, ProductsPage, Services } from "./pages";

const MailRedirect = () => {
  const location = useLocation();
  const webmailUrl = import.meta.env.VITE_OUMU_WEBMAIL_URL;

  useEffect(() => {
    if (location.pathname === "/mail" && webmailUrl) {
      window.location.href = webmailUrl;
    }
  }, [location, webmailUrl]);

  return null;
};

const App = () => (
  <Router>
    <RouteEffects />
    <Header />
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/about" element={<AboutUs />} />
      <Route path="/services" element={<Services />} />
      <Route path="/business-travel" element={<BusinessTravelPage />} />
      <Route path="/products" element={<ProductsPage />} />
      <Route path="/contact" element={<ContactUsPage />} />
      <Route path="/mail" element={<MailRedirect />} />
    </Routes>
  </Router>
);

export default App;
