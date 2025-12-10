export default function HomePage() {
  return (
    <div style={{ padding: "60px 20px", textAlign: "center" }}>
      
      {/* HERO */}
      <section
        style={{
          background: "linear-gradient(135deg, #0a4aa3, #1f6fe0)",
          color: "#fff",
          padding: "80px 30px",
          borderRadius: 20,
        }}
      >
        <h1 style={{ fontSize: 42, marginBottom: 15 }}>
          VIVA ATTESTATION
        </h1>

        <p style={{ fontSize: 18, maxWidth: 700, margin: "0 auto" }}>
          20+ Years of Trusted Passport, Visa, Apostille & Document Legalisation Services
        </p>

        <button
          style={{
            marginTop: 30,
            padding: "12px 30px",
            background: "#fff",
            color: "#0a4aa3",
            border: "none",
            borderRadius: 30,
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          Get Started
        </button>
      </section>

      {/* SERVICES PREVIEW */}
      <section style={{ marginTop: 80 }}>
        <h2 style={{ marginBottom: 40 }}>Our Core Services</h2>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            flexWrap: "wrap",
            gap: 30,
          }}
        >
          {["Passport Services", "Visa Processing", "Apostille & Attestation"].map(
            (service) => (
              <div
                key={service}
                style={{
                  width: 260,
                  padding: 20,
                  borderRadius: 14,
                  background: "#fff",
                  boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
                }}
              >
                <h3>{service}</h3>
                <p style={{ fontSize: 14, marginTop: 10 }}>
                  Professional handling with fast processing and full transparency.
                </p>
              </div>
            )
          )}
        </div>
      </section>
    </div>
  );
}
