

export default function Home() {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "80px",
      }}
    >
      <div style={{ maxWidth: 720 }}>
        <h1 style={{ fontSize: 56, marginBottom: 14 }}>
          Hi, I’m Deekshitha Aluka
        </h1>

        <p
          style={{
            color: "rgba(231,238,252,0.85)",
            fontSize: 18,
            lineHeight: 1.7,
          }}
        >
          I’m a dedicated Computer Science student focused on software development
          and big data analytics. I enjoy building real-world projects that push
          me to grow, refine my skills, and solve problems with clarity and
          determination. Highly motivated and adaptable, I strive to create
          meaningful, well-engineered solutions with real impact.
        </p>

        <a
          href="#contact"
          style={{
            display: "inline-block",
            marginTop: 28,
            padding: "14px 22px",
            borderRadius: 12,
            background: "#3b82f6",
            color: "white",
            textDecoration: "none",
            fontWeight: 700,
            fontSize: 16,
          }}
        >
          Let’s Connect
        </a>
      </div>
      <div
        style={{
          width: 320,
          height: 420,
          borderRadius: 18,
          overflow: "hidden",
          boxShadow: "0 20px 50px rgba(0,0,0,0.55)",
        }}
      >
        <img
          src="/profile.jpeg"
          alt="Deekshitha Aluka"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      </div>
    </div>
  );
}
