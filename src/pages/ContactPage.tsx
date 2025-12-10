export default function ContactSection() {
  return (
    <div
      style={{
        padding: "90px 20px",
        background: "#ffffff",
        textAlign: "center",
      }}
    >
      <h2 style={{ fontSize: 32, marginBottom: 10 }}>
        Get in Touch with VIVA ATTESTATION
      </h2>

      <p style={{ fontSize: 16, marginBottom: 50 }}>
        We’re here to help you with Passport, Visa, Apostille & Legalisation services.
      </p>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          flexWrap: "wrap",
          gap: 40,
          maxWidth: 1000,
          margin: "0 auto",
        }}
      >
        {/* CONTACT FORM */}
        <form
          style={{
            width: 420,
            maxWidth: "100%",
            padding: 30,
            borderRadius: 18,
            background: "#f4f7fb",
            boxShadow: "0 10px 25px rgba(0,0,0,0.08)",
            textAlign: "left",
          }}
        >
          <input style={inputStyle} placeholder="Full Name" />
          <input style={inputStyle} placeholder="Email Address" />
          <input style={inputStyle} placeholder="Phone Number" />
          <textarea
            style={{ ...inputStyle, height: 100 }}
            placeholder="How can we help you?"
          />

          <button
            style={{
              marginTop: 15,
              padding: "12px 28px",
              background: "#0a4aa3",
              color: "#fff",
              border: "none",
              borderRadius: 30,
              fontWeight: "bold",
              cursor: "pointer",
              width: "100%",
            }}
          >
            Send Enquiry
          </button>
        </form>

        {/* CONTACT INFO */}
        <div
          style={{
            width: 300,
            maxWidth: "100%",
            padding: 30,
            borderRadius: 18,
            background: "#0a4aa3",
            color: "#fff",
            textAlign: "left",
          }}
        >
          <h3 style={{ marginBottom: 20 }}>Contact Information</h3>

          <p><b>Email:</b> vivaattestation@gmail.com</p>
          <p><b>Phone:</b> +91-9096462521</p>
          <p><b>Office:</b> Mumbai, Maharashtra</p>

          <div
            style={{
              marginTop: 30,
              padding: 20,
              background: "#1f6fe0",
              borderRadius: 12,
              textAlign: "center",
            }}
          >
            Open: Mon–Sat, 10AM–7PM
          </div>
        </div>
      </div>
    </div>
  );
}

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: "12px",
  marginBottom: 12,
  borderRadius: 8,
  border: "1px solid #ccc",
};
