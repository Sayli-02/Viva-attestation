type Props = {
  title: string;
  description: string;
};

export default function ServiceCard({ title, description }: Props) {
  return (
    <div style={card}>
      <h3 style={titleStyle}>{title}</h3>
      <p style={descStyle}>{description}</p>
    </div>
  );
}

const card = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
  gap: "25px",
  padding: "60px 20px",
  maxWidth: "1200px",
  margin: "0 auto",
};


const titleStyle = {
  marginBottom: "10px",
  color: "#0b4db8",
};

const descStyle = {
  color: "#444",
  fontSize: "15px",
  lineHeight: "1.6",
};
