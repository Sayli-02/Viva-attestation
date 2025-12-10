export default function AboutPage() {
  return (
    <div
      style={{
        padding: "80px 20px",
        maxWidth: "1000px",
        margin: "0 auto",
        textAlign: "center",
      }}
    >
      <h2 style={{ fontSize: 32, marginBottom: 20 }}>
        About VIVA ATTESTATION
      </h2>

      <p style={{ fontSize: 16, lineHeight: 1.8, maxWidth: 800, margin: "0 auto" }}>
        VIVA ATTESTATION is a trusted name in Passport, Visa, Apostille and
        Document Legalisation services with over <b>20+ years of experience</b>.
        We have successfully assisted thousands of clients with international
        documentation for education, employment, business and travel.
      </p>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: 30,
          marginTop: 50,
          flexWrap: "wrap",
        }}
      >
        {[
          "20+ Years Experience",
          "10,000+ Happy Clients",
          "Fast Processing",
          "100% Transparency",
        ].map((item) => (
          <div
            key={item}
            style={{
              width: 220,
              padding: 20,
              borderRadius: 16,
              background: "#f4f7fb",
              boxShadow: "0 8px 20px rgba(0,0,0,0.08)",
            }}
          >
            <b>{item}</b>
          </div>
        ))}
      </div>
    </div>
  );
}
