export default function ContactPage() {
  return (
    <div style={container}>
      <div style={header}>
        <h1 style={title}>Get in Touch</h1>
        <p style={subtitle}>
          Our team is ready to assist you with fast and reliable documentation
          support.
        </p>
      </div>

      <div style={card}>
        <div style={row}>
          <strong>📍 Office Address</strong>
          <span>Dombivali East, Thane 421503</span>
        </div>

        <div style={row}>
          <strong>📞 Phone</strong>
          <span>+91-9096462521</span>
        </div>

        <div style={row}>
          <strong>📧 Email</strong>
          <span>vivaattestation@gmail.com</span>
        </div>

        <div style={row}>
          <strong>🕘 Working Hours</strong>
          <span>Mon – Sat, 10:00 AM – 7:00 PM</span>
        </div>
      </div>
    </div>
  );
}

const container = {
  maxWidth: "900px",
  margin: "90px auto",
  padding: "0 20px",
};

const header = {
  textAlign: "center" as const,
  marginBottom: "35px",
};

const title = {
  fontSize: "36px",
  fontWeight: "bold",
  color: "#0b4db8",
  marginBottom: "10px",
};

const subtitle = {
  fontSize: "17px",
  color: "#666",
};

const card = {
  background: "linear-gradient(to right, #ffffff, #f4f8ff)",
  padding: "35px",
  borderRadius: "22px",
  boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
};

const row = {
  display: "flex",
  flexDirection: "column" as const,
  gap: "6px",
  fontSize: "16px",
  color: "#333",
  padding: "12px 0",
  borderBottom: "1px solid #e6ecff",
};
