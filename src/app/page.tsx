"use client";

import Image from "next/image";

export default function Home() {
  const skills = [
    { icon: "💻", text: "HTML, CSS, JavaScript" },
    { icon: "⚛", text: "React & Next.js" },
    { icon: "🛢", text: "MySQL Database" },
    { icon: "🎨", text: "UI/UX Design" },
    { icon: "📱", text: "Mobile Friendly Design" },
  ];

  const projects = [
    { img: "/barik.jpeg", title: "Barikan", desc: "Selamatan atau syukuran bersama warga sekitar." },
    { img: "/gerjal.jpeg", title: "Jalan Sehat", desc: "Olahraga ringan dengan berjalan bersama-sama serta pembagian doorprize." },
    { img: "/karvil.jpeg", title: "Karnaval", desc: "Pawai meriah dengan kostum, seni budaya, musik, dan kreativitas masyarakat." },
  ];

  return (
    <main
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, pink, white)",
        padding: "40px 20px",
        fontFamily: "Segoe UI, Arial, sans-serif",
      }}
    >
      {/* Header */}
      <h1
        style={{
          textAlign: "center",
          fontSize: "48px",
          marginBottom: "25px",
          color: "#e75480",
          fontWeight: "bold",
          textShadow: "2px 2px 8px rgba(255,182,193,0.8)",
          letterSpacing: "2px",
        }}
      >
        🌸 Bio Data Lia 🌸
      </h1>

      {/* Foto Profil & Biodata */}
      <section
        style={{
          maxWidth: "900px",
          margin: "0 auto",
          background: "white",
          borderRadius: "20px",
          padding: "30px",
          display: "flex",
          alignItems: "center",
          gap: "30px",
          boxShadow: "0 8px 25px rgba(255,182,193,0.6)",
        }}
      >
        <Image
          src="/ujan.jpeg"
          alt="Ferlia Febriyanti"
          width={220}
          height={220}
          style={{
            borderRadius: "50%",
            objectFit: "cover",
            border: "6px solid pink",
          }}
        />
        <ul
          style={{
            fontSize: "18px",
            lineHeight: "1.8",
            listStyle: "none",
            margin: 0,
            padding: 0,
            color: "#555",
          }}
        >
          <li><b style={{ color: "#e75480" }}>Nama:</b> Ferlia Febriyanti</li>
          <li><b style={{ color: "#e75480" }}>Jurusan:</b> Rekayasa Perangkat Lunak (RPL)</li>
          <li><b style={{ color: "#e75480" }}>Hobby:</b> Nonton Drakor</li>
          <li><b style={{ color: "#e75480" }}>Alamat:</b> JL. Panji Suroso Utara GG 1</li>
          <li><b style={{ color: "#e75480" }}>Email:</b> febriyantiferlia@email.com</li>
        </ul>
      </section>

      {/* Skills */}
      <section
        style={{
          margin: "50px auto",
          textAlign: "center",
          maxWidth: "900px",
          background: "rgba(255,255,255,0.9)",
          borderRadius: "20px",
          padding: "30px",
          boxShadow: "0 6px 15px rgba(255,182,193,0.5)",
        }}
      >
        <h2
          style={{
            fontSize: "32px",
            marginBottom: "25px",
            color: "#e75480",
            fontWeight: "bold",
            textShadow: "1px 1px 6px rgba(255,182,193,0.8)",
          }}
        >
          💡 My Skills
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "20px" }}>
          {skills.map((skill, i) => (
            <div
              key={i}
              style={{
                background: "linear-gradient(135deg, pink, white)",
                borderRadius: "15px",
                padding: "20px",
                fontWeight: "bold",
                fontSize: "16px",
                boxShadow: "0 6px 12px rgba(255,182,193,0.5)",
                color: "#333",
                transition: "0.3s",
              }}
            >
              <span style={{ fontSize: "26px", marginRight: "8px" }}>{skill.icon}</span>
              {skill.text}
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section
        style={{
          margin: "50px auto",
          textAlign: "center",
          maxWidth: "900px",
          background: "rgba(255,255,255,0.95)",
          borderRadius: "20px",
          padding: "30px",
          boxShadow: "0 6px 15px rgba(255,182,193,0.5)",
        }}
      >
        <h2
          style={{
            fontSize: "32px",
            marginBottom: "25px",
            color: "#e75480",
            fontWeight: "bold",
            textShadow: "1px 1px 6px rgba(255,182,193,0.8)",
          }}
        >
          📂 Project Karang Taruna
        </h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "25px" }}>
          {projects.map((project, i) => (
            <div
              key={i}
              style={{
                background: "linear-gradient(135deg, white, pink)",
                borderRadius: "15px",
                padding: "15px",
                boxShadow: "0 4px 12px rgba(255,182,193,0.5)",
                textAlign: "center",
              }}
            >
              <Image
                src={project.img}
                alt={project.title}
                width={420}
                height={260}
                style={{
                  borderRadius: "12px",
                  objectFit: "cover",
                  border: "3px solid pink",
                }}
              />
              <h3
                style={{
                  marginTop: "15px",
                  fontSize: "20px",
                  color: "#e75480",
                  fontWeight: "bold",
                  textShadow: "1px 1px 4px rgba(255,182,193,0.8)",
                }}
              >
                {project.title}
              </h3>
              <p style={{ color: "#444", fontSize: "15px", marginTop: "6px", lineHeight: "1.6" }}>
                {project.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section
        style={{
          margin: "50px auto",
          textAlign: "center",
          maxWidth: "600px",
          background: "linear-gradient(135deg, pink, white)",
          borderRadius: "20px",
          padding: "30px",
          boxShadow: "0 6px 15px rgba(255,182,193,0.5)",
        }}
      >
        <h2
          style={{
            fontSize: "32px",
            marginBottom: "20px",
            color: "white",
            fontWeight: "bold",
            textShadow: "1px 1px 6px pink",
          }}
        >
          📩 Contact Me
        </h2>
        <p style={{ color: "#333", fontSize: "16px" }}>
          <b>Email:</b>{" "}
          <a href="mailto:febriyantiferlia@email.com" style={{ color: "#e75480", fontWeight: "bold" }}>
            febriyantiferlia@email.com
          </a>
        </p>
        <p style={{ color: "#333", fontSize: "16px" }}>
          <b>Instagram:</b>{" "}
          <a href="https://www.instagram.com/ferliiaa_?igsh=YTM0ZmR6eHYwajBm" target="_blank" style={{ color: "#e75480", fontWeight: "bold" }}>
            ferliiaa_
          </a>
        </p>
         <p style={{ color: "#333", fontSize: "16px" }}>
          <b>Tiktok:</b>{" "}
          <a href="https://www.tiktok.com/@f3rliaa?_t=ZS-8zCHj0vKE8u&_r=1" style={{ color: "#e75480", fontWeight: "bold" }}>
            f3liaa
          </a>
        </p>
      </section>
    </main>
  );
}
