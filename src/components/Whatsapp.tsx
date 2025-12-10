export default function WhatsAppButton() {
  return (
    <a
      href="https://wa.me/91XXXXXXXXXX"
      target="_blank"
      rel="noreferrer"
      style={{
        position: "fixed",
        bottom: 20,
        right: 20,
        background: "#25D366",
        color: "#fff",
        padding: "12px 20px",
        borderRadius: 50,
        fontWeight: "bold",
        textDecoration: "none",
        boxShadow: "0 8px 20px rgba(0,0,0,0.3)",
        zIndex: 999,
      }}
    >
      💬 WhatsApp
    </a>
  );
}
