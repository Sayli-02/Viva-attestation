import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/Whatsapp";

import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import ServicesSection from "./pages/ServicePage";
import ContactSection from "./pages/ContactPage";

export default function App() {
  return (
    <div style={{ width: "100%", margin: 0 }}>

      <Navbar />
      <HomePage />
      <AboutPage />
      <ServicesSection />
      <ContactSection />
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
