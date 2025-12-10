export default function Navbar() {
  return (
    <nav
      style={{
        padding: "20px",
        borderBottom: "1px solid #ddd",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <b style={{ color: "#0a4aa3", fontSize: 18 }}>
        VIVA ATTESTATION
      </b>

      <div style={{ display: "flex", gap: 20, fontSize: 14 }}>
        <span>Home</span>
        <span>About</span>
        <span>Services</span>
        <span>Contact</span>
      </div>
    </nav>
  );
}
