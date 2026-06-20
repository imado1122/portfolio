"use client";

import { useState, useEffect } from "react";
import {
  Shield,
  Network,
  Server,
  Terminal,
  Mail,
  Phone,
  MapPin,
  ChevronDown,
  Code2,
  Lock,
  Cpu,
  Cloud,
  Menu,
  X,
  Sun,
  Moon,
} from "lucide-react";

// ── CUSTOM ICONS ─────────────────────────────────────────────────────────────

function LinkedinIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function GithubIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

// ── THEME ─────────────────────────────────────────────────────────────────────

const darkTheme = {
  bg: "#0a0f1e",
  bgAlt: "rgba(15,23,42,0.5)",
  bgCard: "rgba(15, 23, 42, 0.8)",
  border: "rgba(0,212,255,0.15)",
  borderHover: "rgba(0,212,255,0.4)",
  text: "#e2e8f0",
  textMuted: "#94a3b8",
  textFaint: "#64748b",
  textVeryFaint: "#475569",
  navBg: "rgba(10,15,30,0.95)",
  navBorder: "rgba(0,212,255,0.1)",
  mobileMenuBg: "rgba(10,15,30,0.98)",
  mobileMenuBorder: "rgba(0,212,255,0.15)",
  mobileMenuDivider: "rgba(255,255,255,0.05)",
  termBg: "#0d1117",
  termHeader: "#161b22",
  termBorder: "#30363d",
  termComment: "#6e7681",
  termValue: "#a5d6ff",
  skillTrack: "rgba(255,255,255,0.08)",
  expDotBg: "#0a0f1e",
  footerBorder: "rgba(255,255,255,0.05)",
  footerText: "#334155",
  toolPillBg: "rgba(0,212,255,0.08)",
  toolPillBorder: "rgba(0,212,255,0.2)",
  langPillBorder: "rgba(0,212,255,0.25)",
};

const lightTheme = {
  bg: "#f1f5f9",
  bgAlt: "rgba(226,232,240,0.6)",
  bgCard: "rgba(255,255,255,0.92)",
  border: "rgba(0,130,200,0.18)",
  borderHover: "rgba(0,130,200,0.45)",
  text: "#0f172a",
  textMuted: "#475569",
  textFaint: "#64748b",
  textVeryFaint: "#94a3b8",
  navBg: "rgba(241,245,249,0.96)",
  navBorder: "rgba(0,130,200,0.15)",
  mobileMenuBg: "rgba(241,245,249,0.99)",
  mobileMenuBorder: "rgba(0,130,200,0.15)",
  mobileMenuDivider: "rgba(0,0,0,0.06)",
  termBg: "#1e293b",
  termHeader: "#0f172a",
  termBorder: "#334155",
  termComment: "#94a3b8",
  termValue: "#7dd3fc",
  skillTrack: "rgba(0,0,0,0.08)",
  expDotBg: "#f1f5f9",
  footerBorder: "rgba(0,0,0,0.08)",
  footerText: "#94a3b8",
  toolPillBg: "rgba(0,100,200,0.06)",
  toolPillBorder: "rgba(0,100,200,0.18)",
  langPillBorder: "rgba(0,100,200,0.22)",
};

// ── DATA ──────────────────────────────────────────────────────────────────────

const skills = {
  networking: [
    { name: "Cisco Routing & Switching", level: 85 },
    { name: "TCP/IP & Subnetting", level: 90 },
    { name: "VLAN Design & Inter-VLAN Routing", level: 85 },
    { name: "OSPF / Static Routing", level: 80 },
    { name: "Firewall / IDS/IPS", level: 78 },
    { name: "VPN Configuration", level: 75 },
  ],
  systems: [
    { name: "Active Directory & GPO", level: 82 },
    { name: "Windows Server 2019", level: 82 },
    { name: "VMware ESXi / Hyper-V", level: 78 },
    { name: "Linux Administration", level: 80 },
  ],
  cybersecurity: [
    { name: "Network Security Auditing", level: 78 },
    { name: "Nmap / Wireshark", level: 85 },
    { name: "Vulnerability Assessment", level: 75 },
    { name: "Metasploit / Kali Linux", level: 75 },
  ],
};

const experiences = [
  {
    title: "Pentester (Intern)",
    company: "DataProtect",
    location: "Casablanca",
    period: "Aug 2025 — Dec 2025",
    color: "#00d4ff",
    points: [
      "Performed penetration tests and vulnerability audits on client environments.",
      "Evaluated system and network security to identify critical flaws.",
      "Analysed threats and participated in incident response activities.",
      "Used standard tools: Nmap, Burp Suite, Metasploit, Wireshark, Kali Linux.",
    ],
  },
  {
    title: "IT Support Intern",
    company: "OFPPT",
    location: "Casablanca",
    period: "Jun 2025 — Jul 2025",
    color: "#8b5cf6",
    points: [
      "Provided technical assistance to users and resolved IT incidents.",
      "Installed and updated applications on workstations.",
      "Diagnosed and troubleshot hardware and software issues.",
      "Maintained local network infrastructure and daily technical support.",
    ],
  },
  {
    title: "IT Support Technician (Intern)",
    company: "Centre Médico-Psycho-Social",
    location: "Casablanca",
    period: "May 2025",
    color: "#10b981",
    points: [
      "Diagnosed and resolved hardware and software problems across a computer fleet.",
      "Upgraded operating systems and obsolete hardware.",
      "Installed and configured business applications to optimise productivity in a medical setting.",
    ],
  },
];

const projects = [
  {
    title: "Windows Post-Exploitation",
    date: "Nov 2025",
    icon: <Shield size={20} />,
    color: "#ff4444",
    tags: ["Kali Linux", "PowerShell", "Metasploit", "Impacket", "MITRE ATT&CK"],
    description:
      "Research on Living-off-the-Land (LotL) techniques for long-term persistence in Active Directory environments. Mapped all attack vectors to the MITRE ATT&CK framework, automated backdoor deployment via advanced PowerShell scripts, and demonstrated the detection gap between traditional AV and behavioural monitoring.",
  },
  {
    title: "Active Directory Lab",
    date: "2024",
    icon: <Server size={20} />,
    color: "#8b5cf6",
    tags: ["Windows Server 2019", "Active Directory", "DNS", "DHCP", "GPO"],
    description:
      "Full deployment of a Windows Server infrastructure with Active Directory, DNS, DHCP, and Group Policy Objects for centralised management of a simulated enterprise environment.",
  },
  {
    title: "Cybersecurity Lab",
    date: "2024",
    icon: <Lock size={20} />,
    color: "#00d4ff",
    tags: ["VMware ESXi", "Hyper-V", "Kali Linux", "Metasploitable"],
    description:
      "Built a virtualised environment for safe penetration testing practice, including attacker machines, vulnerable targets, and network segmentation to simulate real-world attack scenarios.",
  },
  {
    title: "Cisco Network Infrastructure",
    date: "2024",
    icon: <Network size={20} />,
    color: "#10b981",
    tags: ["Cisco IOS", "VLAN", "OSPF", "ACL", "Packet Tracer"],
    description:
      "Implemented VLANs, OSPF routing, and ACL-based access control in a lab environment, simulating a segmented enterprise network with inter-VLAN routing and security policies.",
  },
];

const education = [
  {
    degree: "Diplôme de Technicien Spécialisé",
    field: "Infrastructure Digitale — Systèmes & Réseaux",
    school: "OFPPT",
    location: "Casablanca",
    period: "2023 — 2025",
    color: "#00d4ff",
  },
  {
    degree: "Baccalauréat",
    field: "Sciences Physiques",
    school: "Lycée Mohamed Derfoufi",
    location: "Agadir",
    period: "2022 — 2023",
    color: "#8b5cf6",
  },
];

// ── COMPONENTS ────────────────────────────────────────────────────────────────

function SkillBar({ name, level, th }: { name: string; level: number; th: typeof darkTheme }) {
  return (
    <div className="mb-4">
      <div className="flex justify-between mb-1">
        <span style={{ color: th.textMuted, fontSize: 14 }}>{name}</span>
        <span style={{ color: "#00d4ff", fontSize: 13 }}>{level}%</span>
      </div>
      <div style={{ height: 6, background: th.skillTrack, borderRadius: 999 }}>
        <div
          style={{
            height: "100%",
            width: `${level}%`,
            borderRadius: 999,
            background: "linear-gradient(90deg, #00d4ff, #8b5cf6)",
            transition: "width 1.2s ease-out",
          }}
        />
      </div>
    </div>
  );
}

function SectionTitle({ children, th }: { children: React.ReactNode; th: typeof darkTheme }) {
  return (
    <div className="mb-10 text-center">
      <h2
        className="gradient-text"
        style={{ fontSize: "clamp(1.6rem, 3vw, 2.2rem)", fontWeight: 700 }}
      >
        {children}
      </h2>
      <div
        style={{
          width: 60,
          height: 3,
          background: "linear-gradient(90deg, #00d4ff, #8b5cf6)",
          margin: "12px auto 0",
          borderRadius: 999,
        }}
      />
    </div>
  );
}

// ── MAIN PAGE ─────────────────────────────────────────────────────────────────

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [typed, setTyped] = useState("");
  const [isDark, setIsDark] = useState(true);

  const th = isDark ? darkTheme : lightTheme;

  const titles = ["Network Technician", "Infrastructure Engineer", "Cisco Network Admin", "LAN/WAN Specialist", "IT Support Technician"];
  useEffect(() => {
    let titleIndex = 0;
    let charIndex = 0;
    let deleting = false;
    let pause = 0;

    const tick = () => {
      const current = titles[titleIndex];
      if (!deleting && charIndex <= current.length) {
        setTyped(current.slice(0, charIndex));
        charIndex++;
        if (charIndex > current.length) { deleting = true; pause = 20; }
      } else if (deleting && charIndex >= 0) {
        pause--;
        if (pause <= 0) {
          setTyped(current.slice(0, charIndex));
          charIndex--;
          if (charIndex < 0) { deleting = false; titleIndex = (titleIndex + 1) % titles.length; charIndex = 0; }
        }
      }
    };

    const interval = setInterval(tick, 80);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = ["About", "Skills", "Experience", "Projects", "Contact"];

  const cardStyle = {
    borderRadius: 12,
    border: `1px solid ${th.border}`,
    background: th.bgCard,
    backdropFilter: "blur(10px)",
    transition: "all 0.3s ease",
  };

  return (
    <div style={{ background: th.bg, minHeight: "100vh", color: th.text, transition: "background 0.3s, color 0.3s" }}>

      {/* ── NAV ── */}
      <nav
        style={{
          position: "fixed",
          top: 0, left: 0, right: 0,
          zIndex: 50,
          background: scrolled ? th.navBg : "transparent",
          backdropFilter: scrolled ? "blur(12px)" : "none",
          borderBottom: scrolled ? `1px solid ${th.navBorder}` : "none",
          transition: "all 0.3s",
          padding: "14px 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Logo — "imad networking" */}
        <span
          className="gradient-text"
          style={{ fontSize: 18, fontWeight: 700, fontFamily: "Courier New, monospace", letterSpacing: "-0.5px" }}
        >
          imade networking
        </span>

        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          {/* Desktop nav links */}
          <div className="hidden md:flex gap-6">
            {navLinks.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="nav-link"
                style={{ color: th.textMuted, fontSize: 14, textDecoration: "none" }}
              >
                {link}
              </a>
            ))}
          </div>

          {/* GitHub icon link */}
          <a
            href="https://github.com/imado1122"
            target="_blank"
            rel="noopener noreferrer"
            title="GitHub"
            style={{ color: th.textMuted, display: "flex", alignItems: "center", transition: "color 0.2s" }}
            onMouseEnter={e => (e.currentTarget.style.color = "#00d4ff")}
            onMouseLeave={e => (e.currentTarget.style.color = th.textMuted)}
          >
            <GithubIcon size={19} />
          </a>

          {/* Dark / Light toggle */}
          <button
            onClick={() => setIsDark(!isDark)}
            title={isDark ? "Switch to light mode" : "Switch to dark mode"}
            style={{
              background: isDark ? "rgba(0,212,255,0.1)" : "rgba(0,0,0,0.06)",
              border: `1px solid ${isDark ? "rgba(0,212,255,0.3)" : "rgba(0,0,0,0.12)"}`,
              borderRadius: 8,
              padding: "6px 8px",
              cursor: "pointer",
              color: isDark ? "#00d4ff" : "#f59e0b",
              display: "flex",
              alignItems: "center",
              transition: "all 0.3s",
            }}
          >
            {isDark ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          {/* Mobile menu toggle */}
          <button
            className="md:hidden"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            style={{ color: "#00d4ff", background: "none", border: "none", cursor: "pointer", display: "flex" }}
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div
          style={{
            position: "fixed", top: 52, left: 0, right: 0, zIndex: 49,
            background: th.mobileMenuBg,
            padding: "16px 24px",
            borderBottom: `1px solid ${th.mobileMenuBorder}`,
          }}
        >
          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              onClick={() => setMobileMenuOpen(false)}
              style={{
                display: "block", padding: "10px 0",
                color: th.textMuted, textDecoration: "none", fontSize: 15,
                borderBottom: `1px solid ${th.mobileMenuDivider}`,
              }}
            >
              {link}
            </a>
          ))}
        </div>
      )}

      {/* ── HERO ── */}
      <section
        style={{
          minHeight: "100vh",
          display: "flex", alignItems: "center", justifyContent: "center",
          padding: "80px 24px 40px",
          position: "relative", overflow: "hidden",
        }}
      >
        <div style={{ position: "absolute", width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle, rgba(0,212,255,0.06) 0%, transparent 70%)", top: "10%", right: "-10%", pointerEvents: "none" }} />
        <div style={{ position: "absolute", width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle, rgba(139,92,246,0.06) 0%, transparent 70%)", bottom: "10%", left: "-5%", pointerEvents: "none" }} />

        <div style={{ textAlign: "center", maxWidth: 720 }} className="fade-in-up">
          {/* Badge */}
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, padding: "6px 16px", borderRadius: 999, border: "1px solid rgba(0,212,255,0.3)", background: "rgba(0,212,255,0.08)", marginBottom: 24, fontSize: 13, color: "#00d4ff" }}>
            <Network size={14} />
            Available for opportunities
          </div>

          <h1 style={{ fontSize: "clamp(2.4rem, 6vw, 4rem)", fontWeight: 800, lineHeight: 1.15, marginBottom: 16 }}>
            Imade <span className="gradient-text">Boukrim</span>
          </h1>

          {/* Typewriter */}
          <div style={{ fontSize: "clamp(1rem, 2.5vw, 1.4rem)", color: th.textMuted, marginBottom: 32, fontFamily: "Courier New, monospace", minHeight: 36 }}>
            <span style={{ color: "#00d4ff" }}>&gt; </span>
            {typed}
            <span className="cursor-blink" style={{ color: "#00d4ff" }}>|</span>
          </div>

          <p style={{ color: th.textFaint, fontSize: "clamp(0.9rem, 1.5vw, 1.05rem)", maxWidth: 560, margin: "0 auto 40px", lineHeight: 1.7 }}>
            Network Technician & Digital Infrastructure Specialist based in Casablanca, Morocco.
            Specialised in Cisco routing & switching, VLAN design, LAN/WAN administration, and network security.
          </p>

          {/* CTA buttons */}
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <a href="#contact" style={{ padding: "12px 28px", borderRadius: 8, background: "linear-gradient(135deg, #00d4ff, #8b5cf6)", color: "#fff", fontWeight: 600, textDecoration: "none", fontSize: 14, display: "inline-flex", alignItems: "center", gap: 8 }}>
              <Mail size={16} /> Contact Me
            </a>
            <a href="https://github.com/imado1122" target="_blank" rel="noopener noreferrer" style={{ padding: "12px 28px", borderRadius: 8, border: "1px solid rgba(0,212,255,0.35)", color: "#00d4ff", fontWeight: 600, textDecoration: "none", fontSize: 14, display: "inline-flex", alignItems: "center", gap: 8 }}>
              <GithubIcon size={16} /> GitHub
            </a>
            <a href="#projects" style={{ padding: "12px 28px", borderRadius: 8, border: `1px solid ${th.border}`, color: th.textMuted, fontWeight: 600, textDecoration: "none", fontSize: 14, display: "inline-flex", alignItems: "center", gap: 8 }}>
              <Code2 size={16} /> Projects
            </a>
          </div>

          <div style={{ marginTop: 60 }}>
            <a href="#about" style={{ color: th.textVeryFaint, display: "inline-block" }}>
              <ChevronDown size={24} style={{ animation: "bounce 2s infinite" }} />
            </a>
          </div>
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section id="about" style={{ padding: "80px 24px", maxWidth: 1000, margin: "0 auto" }}>
        <SectionTitle th={th}>About Me</SectionTitle>

        {/* 2-column layout: terminal left, bio right */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: 28,
          }}
        >
          {/* Terminal card */}
          <div
            style={{
              background: th.termBg,
              border: `1px solid ${th.termBorder}`,
              borderRadius: 10,
              overflow: "hidden",
              fontFamily: "Courier New, monospace",
            }}
          >
            <div
              style={{
                background: th.termHeader,
                borderBottom: `1px solid ${th.termBorder}`,
                padding: "10px 14px",
                display: "flex",
                alignItems: "center",
                gap: 6,
              }}
            >
              <span style={{ width: 12, height: 12, borderRadius: "50%", background: "#ff5f57", display: "inline-block" }} />
              <span style={{ width: 12, height: 12, borderRadius: "50%", background: "#ffbd2e", display: "inline-block" }} />
              <span style={{ width: 12, height: 12, borderRadius: "50%", background: "#28c840", display: "inline-block" }} />
              <span style={{ color: th.termComment, fontSize: 12, marginLeft: 8 }}>whoami.sh</span>
            </div>
            <div style={{ padding: "22px 20px" }}>
              {[
                ["name", "Imade Boukrim"],
                ["role", "Network Technician"],
                ["location", "Casablanca, Morocco"],
                ["focus", "Cisco · LAN/WAN · Infrastructure"],
                ["github", "github.com/imado1122"],
                ["status", "Open to work ✓"],
              ].map(([key, val]) => (
                <div key={key} style={{ marginBottom: 12, fontSize: 13 }}>
                  <span style={{ color: "#00d4ff" }}>{key}</span>
                  <span style={{ color: th.termComment }}>=</span>
                  <span style={{ color: th.termValue }}>"{val}"</span>
                </div>
              ))}
            </div>
          </div>

          {/* Bio card */}
          <div style={{ ...cardStyle, padding: 30, display: "flex", flexDirection: "column", gap: 16 }}>
            <h3 style={{ color: "#00d4ff", fontSize: 16, fontWeight: 600, margin: 0 }}>Professional Profile</h3>

            <p style={{ color: th.textMuted, lineHeight: 1.8, fontSize: 14, margin: 0 }}>
              I am a Network Technician and Digital Infrastructure Specialist with hands-on experience
              in designing, configuring, and maintaining LAN/WAN environments. I have a proven ability to
              deploy Cisco routing and switching solutions — including VLANs, OSPF, and ACLs — in both
              lab and production settings.
            </p>
            <p style={{ color: th.textMuted, lineHeight: 1.8, fontSize: 14, margin: 0 }}>
              Passionate about building reliable and secure network infrastructures, I enjoy working on
              network segmentation, firewall configuration, VPN tunnels, and Active Directory integration
              to deliver solid, well-documented IT environments.
            </p>

            {/* Quick links */}
            <div style={{ display: "flex", gap: 10, flexWrap: "wrap", paddingTop: 4 }}>
              <a
                href="https://github.com/imado1122"
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "6px 14px", borderRadius: 8, background: "rgba(0,212,255,0.08)", border: "1px solid rgba(0,212,255,0.25)", color: "#00d4ff", fontSize: 13, textDecoration: "none", fontWeight: 500 }}
              >
                <GithubIcon size={14} /> imado1122
              </a>
              <a
                href="https://www.linkedin.com/in/imade-boukrim"
                target="_blank"
                rel="noopener noreferrer"
                style={{ display: "inline-flex", alignItems: "center", gap: 6, padding: "6px 14px", borderRadius: 8, background: "rgba(139,92,246,0.08)", border: "1px solid rgba(139,92,246,0.25)", color: "#8b5cf6", fontSize: 13, textDecoration: "none", fontWeight: 500 }}
              >
                <LinkedinIcon size={14} /> LinkedIn
              </a>
            </div>

            {/* Languages */}
            <div style={{ borderTop: `1px solid ${th.border}`, paddingTop: 16 }}>
              <p style={{ color: th.textFaint, fontSize: 11, marginBottom: 10, textTransform: "uppercase", letterSpacing: 1 }}>Languages</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {[["Tamazight", "Native"], ["Arabic", "Native"], ["French", "Professional"], ["English", "Professional"]].map(([lang, level]) => (
                  <span key={lang} style={{ padding: "4px 12px", borderRadius: 999, border: `1px solid ${th.langPillBorder}`, color: th.textMuted, fontSize: 12 }}>
                    {lang} · <span style={{ color: "#00d4ff" }}>{level}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SKILLS ── */}
      <section id="skills" style={{ padding: "80px 24px", background: th.bgAlt }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <SectionTitle th={th}>Technical Skills</SectionTitle>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 24 }}>
            {/* Networking — primary card */}
            <div style={{ ...cardStyle, padding: 28, borderColor: "rgba(0,212,255,0.3)" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
                <Network style={{ color: "#00d4ff" }} size={20} />
                <h3 style={{ color: th.text, fontWeight: 600 }}>Network Administration</h3>
              </div>
              {skills.networking.map((s) => <SkillBar key={s.name} {...s} th={th} />)}
            </div>

            <div style={{ ...cardStyle, padding: 28 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
                <Server style={{ color: "#8b5cf6" }} size={20} />
                <h3 style={{ color: th.text, fontWeight: 600 }}>Systems & Virtualisation</h3>
              </div>
              {skills.systems.map((s) => <SkillBar key={s.name} {...s} th={th} />)}
            </div>

            <div style={{ ...cardStyle, padding: 28 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
                <Shield style={{ color: "#10b981" }} size={20} />
                <h3 style={{ color: th.text, fontWeight: 600 }}>Network Security</h3>
              </div>
              {skills.cybersecurity.map((s) => <SkillBar key={s.name} {...s} th={th} />)}
            </div>

            <div style={{ ...cardStyle, padding: 28 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
                <Cloud style={{ color: "#f59e0b" }} size={20} />
                <h3 style={{ color: th.text, fontWeight: 600 }}>Tools & Platforms</h3>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {[
                  "Cisco IOS", "Packet Tracer", "Wireshark", "Nmap",
                  "VMware ESXi", "Hyper-V", "Windows Server", "Active Directory",
                  "PowerShell", "Kali Linux", "Metasploit", "Burp Suite",
                  "ProcMon", "Impacket",
                ].map((tool) => (
                  <span key={tool} style={{ padding: "5px 12px", borderRadius: 6, background: th.toolPillBg, border: `1px solid ${th.toolPillBorder}`, color: th.textMuted, fontSize: 12 }}>
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── EXPERIENCE ── */}
      <section id="experience" style={{ padding: "80px 24px", maxWidth: 900, margin: "0 auto" }}>
        <SectionTitle th={th}>Professional Experience</SectionTitle>
        <div style={{ position: "relative" }}>
          <div style={{ position: "absolute", left: 19, top: 0, bottom: 0, width: 2, background: "linear-gradient(180deg, #00d4ff, #8b5cf6, transparent)" }} />
          {experiences.map((exp, i) => (
            <div key={i} style={{ display: "flex", gap: 28, marginBottom: 40, paddingLeft: 8 }}>
              <div style={{ flexShrink: 0, marginTop: 4 }}>
                <div style={{ width: 22, height: 22, borderRadius: "50%", border: `3px solid ${exp.color}`, background: th.expDotBg, boxShadow: `0 0 10px ${exp.color}50` }} />
              </div>
              <div style={{ ...cardStyle, padding: 24, flex: 1 }}>
                <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 8, marginBottom: 12 }}>
                  <div>
                    <h3 style={{ fontWeight: 700, fontSize: 16, color: th.text }}>{exp.title}</h3>
                    <p style={{ color: exp.color, fontSize: 14, fontWeight: 500 }}>{exp.company}</p>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <span style={{ padding: "3px 10px", borderRadius: 999, background: `${exp.color}18`, border: `1px solid ${exp.color}40`, color: exp.color, fontSize: 12 }}>
                      {exp.period}
                    </span>
                    <p style={{ color: th.textVeryFaint, fontSize: 12, marginTop: 4 }}>
                      <MapPin size={11} style={{ display: "inline", marginRight: 3 }} />{exp.location}
                    </p>
                  </div>
                </div>
                <ul style={{ paddingLeft: 0, listStyle: "none", margin: 0 }}>
                  {exp.points.map((point, j) => (
                    <li key={j} style={{ color: th.textMuted, fontSize: 13.5, lineHeight: 1.7, marginBottom: 6, display: "flex", gap: 8 }}>
                      <span style={{ color: exp.color, flexShrink: 0 }}>▹</span>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── PROJECTS ── */}
      <section id="projects" style={{ padding: "80px 24px", background: th.bgAlt }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <SectionTitle th={th}>Projects & Labs</SectionTitle>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 24 }}>
            {projects.map((proj, i) => (
              <div key={i} style={{ ...cardStyle, padding: 24, display: "flex", flexDirection: "column", gap: 14 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{ width: 38, height: 38, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", background: `${proj.color}18`, color: proj.color, border: `1px solid ${proj.color}30` }}>
                    {proj.icon}
                  </div>
                  <div>
                    <h3 style={{ fontWeight: 600, fontSize: 15, color: th.text }}>{proj.title}</h3>
                    <span style={{ color: th.textVeryFaint, fontSize: 12 }}>{proj.date}</span>
                  </div>
                </div>
                <p style={{ color: th.textMuted, fontSize: 13, lineHeight: 1.7 }}>{proj.description}</p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: "auto" }}>
                  {proj.tags.map((tag) => (
                    <span key={tag} style={{ padding: "3px 10px", borderRadius: 6, background: `${proj.color}10`, border: `1px solid ${proj.color}25`, color: proj.color, fontSize: 11 }}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── EDUCATION ── */}
      <section style={{ padding: "80px 24px", maxWidth: 900, margin: "0 auto" }}>
        <SectionTitle th={th}>Education</SectionTitle>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {education.map((edu, i) => (
            <div key={i} style={{ ...cardStyle, padding: 24, display: "flex", gap: 20, alignItems: "flex-start" }}>
              <div style={{ width: 46, height: 46, borderRadius: 10, background: `${edu.color}15`, border: `1px solid ${edu.color}30`, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, color: edu.color }}>
                <Cpu size={20} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 8 }}>
                  <div>
                    <h3 style={{ color: th.text, fontWeight: 600, fontSize: 15 }}>{edu.degree}</h3>
                    <p style={{ color: edu.color, fontSize: 13, marginTop: 2 }}>{edu.field}</p>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <span style={{ padding: "3px 10px", borderRadius: 999, background: `${edu.color}15`, border: `1px solid ${edu.color}35`, color: edu.color, fontSize: 12 }}>
                      {edu.period}
                    </span>
                    <p style={{ color: th.textVeryFaint, fontSize: 12, marginTop: 4 }}>
                      {edu.school} · {edu.location}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" style={{ padding: "80px 24px", background: th.bgAlt }}>
        <div style={{ maxWidth: 760, margin: "0 auto", textAlign: "center" }}>
          <SectionTitle th={th}>Get In Touch</SectionTitle>
          <p style={{ color: th.textFaint, marginBottom: 40, lineHeight: 1.7 }}>
            I am actively looking for internship and junior positions in cybersecurity or network administration.
            Feel free to reach out — I respond promptly.
          </p>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: 14, marginBottom: 40 }}>
            {[
              { icon: <Mail size={20} />, label: "Email", value: "imadboukrim53@gmail.com", href: "mailto:imadboukrim53@gmail.com", color: "#00d4ff" },
              { icon: <Phone size={20} />, label: "Phone", value: "+212 6 82 19 94 86", href: "tel:+212682199486", color: "#8b5cf6" },
              { icon: <MapPin size={20} />, label: "Location", value: "Casablanca, Morocco", href: "#", color: "#10b981" },
              { icon: <LinkedinIcon size={20} />, label: "LinkedIn", value: "/imade-boukrim", href: "https://www.linkedin.com/in/imade-boukrim", color: "#0ea5e9" },
              { icon: <GithubIcon size={20} />, label: "GitHub", value: "imado1122", href: "https://github.com/imado1122", color: "#f59e0b" },
            ].map(({ icon, label, value, href, color }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                style={{
                  ...cardStyle,
                  display: "flex", flexDirection: "column", alignItems: "center", gap: 10,
                  padding: 20, textDecoration: "none",
                }}
              >
                <div style={{ color }}>{icon}</div>
                <div style={{ color: th.textFaint, fontSize: 11, textTransform: "uppercase", letterSpacing: 1 }}>{label}</div>
                <div style={{ color: th.text, fontSize: 12, wordBreak: "break-all" }}>{value}</div>
              </a>
            ))}
          </div>

          <a
            href="mailto:imadboukrim53@gmail.com"
            style={{ display: "inline-flex", alignItems: "center", gap: 10, padding: "14px 36px", borderRadius: 8, background: "linear-gradient(135deg, #00d4ff, #8b5cf6)", color: "#fff", textDecoration: "none", fontWeight: 600, fontSize: 15 }}
          >
            <Mail size={18} />
            Send me an email
          </a>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer style={{ padding: "24px", textAlign: "center", borderTop: `1px solid ${th.footerBorder}`, color: th.footerText, fontSize: 13 }}>
        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 16, flexWrap: "wrap" }}>
          <p style={{ margin: 0 }}>
            Built with <span style={{ color: "#00d4ff" }}>Next.js</span> & <span style={{ color: "#8b5cf6" }}>Tailwind CSS</span>
            {" "}· <span className="gradient-text" style={{ fontWeight: 600 }}>Imade Boukrim</span> · 2025
          </p>
          <a href="https://github.com/imado1122" target="_blank" rel="noopener noreferrer" style={{ display: "inline-flex", alignItems: "center", gap: 5, color: th.textFaint, textDecoration: "none", fontSize: 13 }}>
            <GithubIcon size={14} /> imado1122
          </a>
        </div>
      </footer>

      <style>{`
        @keyframes bounce {
          0%,100%{transform:translateY(0)}
          50%{transform:translateY(8px)}
        }
      `}</style>
    </div>
  );
}
