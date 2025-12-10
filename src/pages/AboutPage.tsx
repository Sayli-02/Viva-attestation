export default function AboutPage() {
  return (
    <div style={container}>
      <div style={header}>
        <h1 style={title}>About Viva Attestation</h1>
        <p style={subtitle}>
          20+ Years of Excellence in Global Documentation Services
        </p>
      </div>

      <div style={card}>
        <p style={text}>
          Viva Attestation is a trusted name in passport services, visa
          processing, apostille, and document legalisation with over two decades
          of industry leadership.
        </p>

        <p style={text}>
          We deliver fast, accurate, and fully transparent services trusted by
          students, professionals, and businesses across multiple countries.
        </p>
      </div>

      {/* IMPACT STATS */}
      <div style={statsGrid}>
        <div style={statBox}>
          <h2 style={statNumber}>20+</h2>
          <p>Years Experience</p>
        </div>

        <div style={statBox}>
          <h2 style={statNumber}>15K+</h2>
          <p>Documents Processed</p>
        </div>

        <div style={statBox}>
          <h2 style={statNumber}>10+</h2>
          <p>Countries Served</p>
        </div>

        <div style={statBox}>
          <h2 style={statNumber}>99%</h2>
          <p>Client Satisfaction</p>
        </div>
      </div>
    </div>
  );
}

const container = {
  maxWidth: "1100px",
  margin: "70px auto",
  padding: "0 18px",
};

const header = {
  textAlign: "center" as const,
  marginBottom: "40px",
};

const title = {
  fontSize: "36px",
  fontWeight: "bold",
  color: "#0b4db8",
};

const subtitle = {
  fontSize: "18px",
  color: "#666",
};

const card = {
  background: "linear-gradient(to right, #ffffff, #f4f8ff)",
  padding: "35px",
  borderRadius: "22px",
  marginBottom: "50px",
  boxShadow: "0 15px 35px rgba(0,0,0,0.1)",
};

const text = {
  fontSize: "17px",
  lineHeight: "1.9",
  color: "#333",
};

const statsGrid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
  gap: "25px",
};

const statBox = {
  background: "#fff",
  padding: "30px",
  borderRadius: "18px",
  textAlign: "center" as const,
  boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
};

const statNumber = {
  fontSize: "32px",
  fontWeight: "bold",
  color: "#1e78ff",
};
