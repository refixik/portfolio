import React, { useState } from "react";

const THEME = {
  bg: "#050505",
  card: "#0a0a0a",
  accent: "#38bdf8",
  text: "#ffffff",
  textDim: "#888888",
  border: "#1a1a1a",
  font: "Inter, system-ui, -apple-system, sans-serif",
};

const s = {
  body: {
    backgroundColor: THEME.bg,
    color: THEME.textDim,
    fontFamily: THEME.font,
    minHeight: "100vh",
    margin: 0,
    scrollBehavior: "smooth",
    overflowX: "hidden",
    backgroundImage: `radial-gradient(${THEME.border} 1px, transparent 1px)`,
    backgroundSize: "30px 30px",
  },
  glow: {
    position: "fixed",
    width: "50vw",
    height: "50vw",
    borderRadius: "50%",
    background: `radial-gradient(circle, ${THEME.accent}08 0%, transparent 70%)`,
    zIndex: -1,
    pointerEvents: "none",
  },
  navbar: {
    display: "flex",
    justifyContent: "center",
    padding: "25px 0",
    position: "fixed",
    width: "100%",
    top: 0,
    zIndex: 1000,
  },
  navPill: {
    backgroundColor: "rgba(5, 5, 5, 0.8)",
    backdropFilter: "blur(15px)",
    border: `1px solid ${THEME.border}`,
    padding: "6px",
    borderRadius: "50px",
    display: "flex",
    gap: "5px",
  },
  navBtn: {
    background: "none",
    border: "none",
    fontWeight: "bold",
    fontSize: "0.75rem",
    cursor: "pointer",
    transition: "0.3s",
    padding: "10px 20px",
    borderRadius: "40px",
  },

  hero: {
    height: "90vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    textAlign: "center",
    padding: "0 20px",
  },
  heroTitle: {
    fontSize: "clamp(3.5rem, 12vw, 7rem)",
    color: THEME.text,
    fontWeight: "900",
    margin: "10px 0",
    letterSpacing: "-5px",
    lineHeight: 0.9,
  },
  accentLabel: {
    color: THEME.accent,
    letterSpacing: "5px",
    fontSize: "0.7rem",
    fontWeight: "bold",
    textTransform: "uppercase",
  },

  container: { maxWidth: "1100px", margin: "0 auto", padding: "60px 20px" },

  bentoGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
    gap: "25px",
  },
  card: {
    backgroundColor: THEME.card,
    border: `1px solid ${THEME.border}`,
    borderRadius: "32px",
    padding: "35px",
    transition: "0.4s ease",
    position: "relative",
  },

  skillBtn: {
    backgroundColor: "#050505",
    border: `1px solid ${THEME.border}`,
    borderRadius: "20px",
    padding: "20px",
    cursor: "pointer",
    marginBottom: "15px",
    overflow: "hidden",
    transition: "0.4s ease",
  },
  skillHeader: {
    display: "flex",
    alignItems: "center",
    gap: "12px",
    color: THEME.text,
    fontWeight: "bold",
  },
  skillDesc: {
    marginTop: "15px",
    fontSize: "0.9rem",
    color: "#666",
    lineHeight: "1.6",
  },

  discordBanner: {
    height: "100px",
    backgroundImage: `linear-gradient(45deg, #0f172a, ${THEME.accent})`,
  },
  avatar: {
    position: "absolute",
    top: "-40px",
    left: "25px",
    width: "80px",
    height: "80px",
    borderRadius: "50%",
    border: `6px solid ${THEME.card}`,
    backgroundColor: THEME.card,
  },
  statusDot: {
    position: "absolute",
    bottom: "5px",
    right: "5px",
    width: "18px",
    height: "18px",
    backgroundColor: "#23a55a",
    borderRadius: "50%",
    border: `4px solid ${THEME.card}`,
  },

  projectGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))",
    gap: "25px",
  },
  projectImg: {
    height: "220px",
    backgroundSize: "cover",
    backgroundPosition: "center",
    borderRadius: "20px",
    marginBottom: "20px",
  },
  tag: {
    fontSize: "0.7rem",
    color: THEME.accent,
    border: `1px solid ${THEME.accent}33`,
    padding: "4px 12px",
    borderRadius: "8px",
    marginRight: "8px",
  },

  socialGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
    gap: "20px",
  },
  socialItem: {
    display: "flex",
    alignItems: "center",
    gap: "20px",
    padding: "25px",
    backgroundColor: "rgba(15, 15, 15, 0.5)",
    border: `1px solid ${THEME.border}`,
    borderRadius: "24px",
    textDecoration: "none",
    cursor: "pointer",
    transition: "0.3s",
  },
  socialIcon: {
    fontSize: "1.5rem",
    backgroundColor: "#000",
    padding: "10px",
    borderRadius: "15px",
    border: `1px solid ${THEME.border}`,
  },
  socialText: {
    flexShrink: 1,
    minWidth: 0,
    textAlign: "left",
    wordBreak: "break-word",
  },

  footer: {
    textAlign: "center",
    padding: "100px 0 50px",
    color: "#222",
    fontSize: "0.8rem",
    fontWeight: "bold",
  },
};

const NavItem = ({ label, target, onScroll }) => {
  const [hover, setHover] = useState(false);
  return (
    <button
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onClick={() => onScroll(target)}
      style={{
        ...s.navBtn,
        color: hover ? THEME.text : THEME.textDim,
        backgroundColor: hover ? "rgba(255,255,255,0.05)" : "transparent",
      }}
    >
      {label}
    </button>
  );
};

const ProjectCard = ({ title, desc, img, tags }) => {
  const [hover, setHover] = useState(false);
  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        ...s.card,
        transform: hover ? "translateY(-12px)" : "none",
        borderColor: hover ? THEME.accent : THEME.border,
        boxShadow: hover ? `0 20px 40px rgba(0,0,0,0.5)` : "none",
      }}
    >
      <div
        style={{
          ...s.projectImg,
          backgroundImage: `url(${img})`,
          opacity: hover ? 1 : 0.4,
          filter: hover ? "none" : "grayscale(100%)",
          transition: "0.5s",
        }}
      ></div>
      <h3
        style={{
          margin: "0 0 10px 0",
          color: hover ? THEME.accent : THEME.text,
          transition: "0.3s",
        }}
      >
        {title}
      </h3>
      <p style={{ fontSize: "0.9rem", lineHeight: "1.6" }}>{desc}</p>
      <div style={{ display: "flex", marginTop: "15px" }}>
        {tags.map((t) => (
          <span key={t} style={s.tag}>
            {t}
          </span>
        ))}
      </div>
    </div>
  );
};

export default function App() {
  const [copied, setCopied] = useState(false);
  const [skill, setSkill] = useState(null);

  const scrollTo = (id) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  const copyDiscord = () => {
    navigator.clipboard.writeText("TwojNick#0000");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div style={s.body}>
      <div style={{ ...s.glow, top: "-10%", left: "-10%" }}></div>

      <nav style={s.navbar}>
        <div style={s.navPill}>
          <NavItem label="HOME" target="home" onScroll={scrollTo} />
          <NavItem label="O MNIE" target="omnie" onScroll={scrollTo} />
          <NavItem label="PRACE" target="projekty" onScroll={scrollTo} />
          <NavItem label="KONTAKT" target="kontakt" onScroll={scrollTo} />
        </div>
      </nav>

      <header id="home" style={s.hero}>
        <span style={s.accentLabel}>Modern Web Dev & Systems Logic</span>
        <h1 style={s.heroTitle}>REFIXIK.DEV</h1>
        <p
          style={{
            fontSize: "1.25rem",
            maxWidth: "600px",
            color: "#666",
            lineHeight: 1.6,
          }}
        >
          16-letni pasjonat kodowania, uczeń liceum informatycznego, który łączy
          HTML z zaawansowaną logiką systemów.
        </p>
      </header>

      <section id="omnie" style={s.container}>
        <div style={s.bentoGrid}>
          <div style={{ ...s.card, gridColumn: "span 2" }}>
            <span
              style={{
                color: THEME.accent,
                fontSize: "0.7rem",
                fontWeight: "bold",
                letterSpacing: "2px",
              }}
            >
              PROFIL
            </span>
            <h2
              style={{
                color: THEME.text,
                margin: "10px 0 20px 0",
                fontSize: "2rem",
              }}
            >
              Edukacja i Pasja
            </h2>
            <p style={{ lineHeight: "1.8", fontSize: "1.1rem" }}>
              Na co dzień kształcę się w{" "}
              <strong>Liceum o profilu Informatycznym</strong>. Moja przygoda z
              IT zaczęła się od gier, gdzie zamiast tylko grać, analizowałem
              mechaniki i bramki logiczne. Dziś tę logikę przenoszę do{" "}
              <strong>Reacta i HTML</strong>.
            </p>

            <div style={{ marginTop: "30px" }}>
              <div
                onClick={() => setSkill(skill === 1 ? null : 1)}
                style={{
                  ...s.skillBtn,
                  height: skill === 1 ? "150px" : "65px",
                }}
              >
                <div style={s.skillHeader}>
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke={THEME.accent}
                    strokeWidth="2"
                  >
                    <polyline points="16 18 22 12 16 6"></polyline>
                    <polyline points="8 6 2 12 8 18"></polyline>
                  </svg>
                  <span>Kodowanie nowoczesnych stron</span>
                </div>
                {skill === 1 && (
                  <p style={s.skillDesc}>
                    Tworzę responsywne interfejsy. Skupiam się na czystości kodu
                    i optymalizacji, by każda strona działała błyskawicznie.
                  </p>
                )}
              </div>
              <div
                onClick={() => setSkill(skill === 2 ? null : 2)}
                style={{
                  ...s.skillBtn,
                  height: skill === 2 ? "150px" : "65px",
                }}
              >
                <div style={s.skillHeader}>
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke={THEME.accent}
                    strokeWidth="2"
                  >
                    <rect x="2" y="6" width="20" height="12" rx="2" />
                    <path d="M6 12h4M8 10v4M15 11h.01M18 13h.01" />
                  </svg>
                  <span>Logika i Mechaniki Gier</span>
                </div>
                {skill === 2 && (
                  <p style={s.skillDesc}>
                    Analizuję systemy w grach, by rozumieć procesy i algorytmy.
                    To pozwala mi projektować lepsze rozwiązania w aplikacjach.
                  </p>
                )}
              </div>
            </div>
          </div>

          <div style={{ ...s.card, padding: 0, overflow: "hidden" }}>
            <div style={s.discordBanner}></div>
            <div style={{ padding: "25px", position: "relative" }}>
              <div style={s.avatar}>
                <img
                  src="https://api.dicebear.com/7.x/pixel-art/svg?seed=Refixik"
                  style={{ width: "100%", borderRadius: "50%" }}
                  alt="avatar"
                />
                <div style={s.statusDot}></div>
              </div>
              <h3
                style={{
                  marginTop: "45px",
                  marginBottom: "5px",
                  color: THEME.text,
                }}
              >
                refixik.reborn
              </h3>
              <p
                style={{ color: THEME.accent, fontSize: "0.85rem", margin: 0 }}
              >
                Informatyk (in progress)
              </p>
              <div
                style={{
                  marginTop: "20px",
                  fontSize: "0.85rem",
                  borderTop: `1px solid ${THEME.border}`,
                  paddingTop: "15px",
                }}
              >
                <div style={{ marginBottom: "5px", color: "#ccc" }}>
                  🎮 Playing: <b>Visual Studio Code</b>
                </div>
                <div style={{ color: "#555" }}>
                  Status: Analysing logic circuits...
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="projekty" style={s.container}>
        <h2
          style={{
            textAlign: "center",
            color: THEME.text,
            fontSize: "3rem",
            marginBottom: "60px",
            letterSpacing: "-2px",
          }}
        >
          Ostatnie Prace
        </h2>
        <div style={s.projectGrid}>
          <ProjectCard
            title="Logic Core"
            desc="Przetwarzanie logiki w czasie rzeczywistym."
            img="https://i.imgur.com/uG9XJp4.png"
            tags={["Logic", "Systems"]}
          />
          <ProjectCard
            title="Bento Portfolio"
            desc="Minimalistyczny design oparty na siatce."
            img="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=800"
            tags={["React", "HTML"]}
          />
          <ProjectCard
            title="Algorithm Visualizer"
            desc="Analizator mechanik i prawdopodobieństwa."
            img="https://images.unsplash.com/photo-1614680376593-902f74cf0d41?q=80&w=800"
            tags={["JS", "Logika"]}
          />
        </div>
      </section>

      <section id="kontakt" style={s.container}>
        <h2
          style={{
            fontSize: "4rem",
            color: THEME.text,
            fontWeight: "900",
            textAlign: "center",
            letterSpacing: "-3px",
            marginBottom: "50px",
          }}
        >
          Napisz do mnie.
        </h2>
        <div style={s.socialGrid}>
          <a href="mailto:kontakt@mail.pl" style={s.socialItem}>
            <span style={s.socialIcon}>✉️</span>
            <div style={s.socialText}>
              <small
                style={{
                  color: "#444",
                  fontWeight: "bold",
                  fontSize: "0.7rem",
                }}
              >
                EMAIL
              </small>
              <div style={{ color: THEME.text }}>kontakdsdt@mail.pl</div>
            </div>
          </a>
          <div onClick={copyDiscord} style={s.socialItem}>
            <span style={s.socialIcon}>🎮</span>
            <div style={s.socialText}>
              <small
                style={{
                  color: "#444",
                  fontWeight: "bold",
                  fontSize: "0.7rem",
                }}
              >
                DISCORD
              </small>
              <div style={{ color: THEME.text }}>
                {copied ? "SKOPIOWANO!" : "refix#6483"}
              </div>
            </div>
          </div>
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            style={s.socialItem}
          >
            <span style={s.socialIcon}>📁</span>
            <div style={s.socialText}>
              <small
                style={{
                  color: "#444",
                  fontWeight: "bold",
                  fontSize: "0.7rem",
                }}
              >
                GITHUB
              </small>
              <div style={{ color: THEME.text }}>github.com/refixik</div>
            </div>
          </a>
        </div>
      </section>

      <footer style={s.footer}>
        Refixik • CODED WITH REACt • {new Date().getFullYear()}
      </footer>
    </div>
  );
}
