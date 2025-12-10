import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav style={nav}>
      <div style={navInner}>
        <h2 style={logo}>VIVA ATTESTATION</h2>

        <div style={links}>
          <Link style={link} to="/">Home</Link>
          <Link style={link} to="/about">About</Link>
          <Link style={link} to="/services">Services</Link>
          <Link style={link} to="/faq">FAQ</Link>
          <Link style={link} to="/contact">Contact</Link>
        </div>
      </div>
    </nav>
  );
}

const nav = {
  width: "100%",
  background: "white",
  borderBottom: "1px solid #eee",
};

const navInner = {
  maxWidth: "1200px",
  margin: "0 auto",
  padding: "16px 20px",
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
};

const logo = {
  color: "#0b4db8",
  fontWeight: "bold",
  fontSize: "20px",
};

const links = {
  display: "flex",
  gap: "20px",
  flexWrap: "wrap" as const,
};


const link = {
  textDecoration: "none",
  color: "#222",
  fontSize: "15px",
  fontWeight: "500",
};
