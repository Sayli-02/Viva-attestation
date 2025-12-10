// import ServiceCard from "../components/ServiceCard";
export default function ServicesSection() {
  const services = [
    {
      title: "Passport Services",
      desc: "New passport, renewal, corrections & Tatkal processing.",
      image: "https://wallpapers.com/images/hd/passport-pictures-huctncquz2fzv1ht.jpg",
    },
    {
      title: "Visa Processing",
      desc: "Tourist, Business, Student & Work visa assistance.",
      image: "https://static.vecteezy.com/system/resources/previews/029/899/960/non_2x/visa-application-travel-approval-immigration-visa-stock-illustration-vector.jpg",
    },
    {
      title: "Apostille & Attestation",
      desc: "MEA apostille, embassy attestation & legalisation.",
      image: "https://marriageinhongkong.com/wp-content/uploads/2022/08/ap1-980x653.jpg",
    },
    {
      title: "Document Legalisation",
      desc: "Complete end-to-end international document support.",
      image: "https://th.bing.com/th/id/R.7d500d8ca6fb1ddfffa1f56121d3b689?rik=Z1fZebbLLlcLkQ&riu=http%3a%2f%2faustralie.diplomatie.belgium.be%2fsites%2fdefault%2ffiles%2fstyles%2ffluid_image%2fpublic%2f2023-06%2fe-legalisatie.png%3fitok%3d1RqUwujz&ehk=tRI0VUp%2bHH995x0HuHWMwvHAWkcpvmTbMp1Wk1Bo%2b%2f4%3d&risl=&pid=ImgRaw&r=0",
    },
  ];

  return (
    <div
      style={{
        padding: "90px 20px",
        background: "#f4f7fb",
        textAlign: "center",
      }}
    >
      <h2 style={{ fontSize: 32, marginBottom: 50 }}>
        Our Professional Services
      </h2>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          flexWrap: "wrap",
          gap: 30,
          maxWidth: 1100,
          margin: "0 auto",
        }}
      >
        {services.map((service) => (
          <div
            key={service.title}
            style={{
              width: 260,
              padding: 25,
              borderRadius: 18,
              background: "#fff",
              boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
              textAlign: "left",
            }}
          >
            {/* ✅ IMAGE */}
            <img
              src={service.image}
              alt={service.title}
              style={{
                width: "100%",
                height: 140,
                objectFit: "cover",
                borderRadius: 12,
                marginBottom: 15,
              }}
            />

            <h3 style={{ marginBottom: 10 }}>{service.title}</h3>
            <p style={{ fontSize: 14, lineHeight: 1.7 }}>
              {service.desc}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
