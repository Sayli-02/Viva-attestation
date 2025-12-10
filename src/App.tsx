import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/Whatsapp";

import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import ServicesPage from "./pages/ServicePage";
import ContactPage from "./pages/ContactPage";
import FAQPage from "./pages/FAQPage";


export default function App() {
  return (
    <>
      <Navbar />

      <main style={{ minHeight: "80vh", width: "100%", overflowX: "hidden" }}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/FAQ" element={<FAQPage />} />
        </Routes>
      </main>

      <Footer />
      <WhatsAppButton />
    </>
  );
}
