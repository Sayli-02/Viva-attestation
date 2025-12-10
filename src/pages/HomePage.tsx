// import ServiceCard from "../components/ServiceCard";

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section style={hero}>
        <h1>VIVA ATTESTATION</h1>
        <p>20+ Years of Trusted Passport, Visa & Legalisation Services</p>
        <button
  style={cta}
  onClick={() => {
    const section = document.getElementById("services");
    section?.scrollIntoView({ behavior: "smooth" });
  }}
>
  Get Started
</button>


      </section>

      {/* SERVICES SECTION */}
<section id="services" style={servicesSection}>
  <h2 style={servicesTitle}>Our Core Services</h2>

  <div style={servicesGrid}>
    <div style={serviceCard}>
      <h3 style={cardTitle}>Passport Services</h3>
      <p>New passport, renewal, corrections & tatkal services.</p>
    </div>

    <div style={serviceCard}>
      <h3 style={cardTitle}>Visa Processing</h3>
      <p>Tourist, student, business & work visas.</p>
    </div>

    <div style={serviceCard}>
      <h3 style={cardTitle}>Apostille & Attestation</h3>
      <p>MEA apostille, embassy & document legalization.</p>
    </div>
  </div>
</section>

    </>
  );
}

const hero = {
  width: "100%",
  maxWidth: "1200px",
  margin: "40px auto",
  padding: "70px 20px",
  borderRadius: "25px",
  background: "linear-gradient(135deg, #0a4aa3, #1e73ff)",
  color: "#fff",
  textAlign: "center" as const,
};

const cta = {
  marginTop: "25px",
  padding: "12px 30px",
  borderRadius: "30px",
  border: "none",
  background: "#ffffff",
  color: "#0a4aa3",
  fontWeight: "bold",
  cursor: "pointer",
};


// // const servicesSection = {
//   padding: "80px 20px",
//   textAlign: "center" as const,
// };

// const grid = {
//   marginTop: "40px",
//   display: "grid",
//   gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
//   gap: "25px",
//   maxWidth: "1200px",
//   marginInline: "auto",
// };

const servicesSection = {
  padding: "80px 20px",
  textAlign: "center" as const,
};

const servicesTitle = {
  fontSize: "32px",
  fontWeight: "bold",
  marginBottom: "40px",
};

const servicesGrid = {
  maxWidth: "1100px",
  margin: "0 auto",
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
  gap: "30px",
};

const serviceCard = {
  background: "#fff",
  borderRadius: "18px",
  padding: "30px",
  boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
  textAlign: "left" as const,
  transition: "0.3s",
};

const cardTitle = {
  fontSize: "20px",
  fontWeight: "bold",
  marginBottom: "10px",
  color: "#0a4aa3",
};
