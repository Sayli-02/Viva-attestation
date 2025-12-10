export default function FAQPage() {
  return (
    <div style={container}>
      <div style={header}>
        <h1 style={title}>Frequently Asked Questions</h1>
        <p style={subtitle}>Quick answers to your most common queries</p>
      </div>

      <div style={grid}>
        <div style={card}>
          <h4>How long does apostille processing take?</h4>
          <p>Usually 3–7 working days depending on document type.</p>
        </div>

        <div style={card}>
          <h4>Do you provide visa services for all countries?</h4>
          <p>Yes, we assist with tourist, business, student & work visas.</p>
        </div>

        <div style={card}>
          <h4>Is document legalisation mandatory for abroad?</h4>
          <p>Yes, for most countries it is required for official purposes.</p>
        </div>

        <div style={card}>
          <h4>Do you offer doorstep document pickup?</h4>
          <p>Yes, we provide secure pickup & drop services in select cities.</p>
        </div>
      </div>
    </div>
  );
}

const container = {
  maxWidth: "1100px",
  margin: "90px auto",
  padding: "0 20px",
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
  fontSize: "17px",
  color: "#666",
};

const grid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
  gap: "25px",
};

const card = {
  background: "white",
  padding: "25px",
  borderRadius: "18px",
  boxShadow: "0 12px 30px rgba(0,0,0,0.08)",
  transition: "0.3s",
};
