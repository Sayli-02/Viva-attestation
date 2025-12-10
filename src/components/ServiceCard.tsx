type Props = {
  title: string;
  description: string;
};

export default function ServiceCard({ title, description }: Props) {
  return (
    <div
      style={{
        width: "260px",
        maxWidth: "100%",
        padding: 20,
        borderRadius: 12,
        background: "#fff",
        boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
        textAlign: "left",
      }}
    >
      <h3 style={{ marginBottom: 10 }}>{title}</h3>
      <p style={{ fontSize: 14, lineHeight: 1.6 }}>{description}</p>
    </div>
  );
}
