import { useState, useEffect, useRef } from "react";
import logoImg from "./assets/logo.png";
import profileImg from "./assets/profile.jpeg";
import cvPdf from "./assets/cv.pdf";
import DotGrid from "./DotGrid";

const CV = {
  name: "Tandin Pema Gyalmo",
  title: "Blockchain Developer & UI/UX Designer",
  tagline: "Building the decentralised future, one smart contract at a time.",
  email: "tandinpemagyalmo@gmail.com",
  phone: "+975 77721470",
  location: "Thimphu, Bhutan",
  linkedin: "https://www.linkedin.com/in/tandinpemagyalmo",
  profile:
    "Motivated Computer Science Graduate with a specialisation in Blockchain from Gyalpozhing College of Information Technology. Hands-on experience in smart contract development and decentralised applications (dApps). Proficient in Solidity, Ethereum, and Hyperledger Fabric, with frontend development skills using React and Figma for UI/UX design.",

  skills: [
    { name: "UI/UX Design (Figma)", level: 92, color: "#A78BFA" },
    { name: "Solidity & Smart Contracts", level: 88, color: "#22D3EE" },
    { name: "React.js", level: 85, color: "#FACC15" },
    { name: "Hyperledger Fabric", level: 82, color: "#A3E635" },
    { name: "HTML / CSS / JavaScript", level: 88, color: "#FB7185" },
    { name: "Blockchain Architecture", level: 85, color: "#22D3EE" },
  ],

  softSkills: ["Problem-Solving", "Creativity & Innovation", "Independence", "Resilience", "Communication", "Teamwork"],

  experience: [
    {
      role: "Marketing Manager & UI/UX Designer",
      company: "Zero Pixel",
      type: "Startup · Thimphu",
      period: "Jan 2024 – Jan 2025",
      icon: "🎨",
      points: [
        "Managed social media platforms, driving brand visibility and audience engagement",
        "Designed user interfaces with Figma and Canva, applying user-centered design principles",
        "Shaped marketing strategies within a fast-moving startup environment",
      ],
    },
    {
      role: "IT Audit Intern",
      company: "Royal Audit Authority",
      type: "Government · Bhutan",
      period: "Nov 2023 – Dec 2023",
      icon: "🔍",
      points: [
        "Reviewed information systems for security, compliance, and operational efficiency",
        "Gained hands-on exposure to risk management practices in real-world audit contexts",
      ],
    },
  ],

  projects: [
    {
      title: "RSEB Bond Tokenization",
      badge: "Capstone",
      tags: ["Blockchain", "React", "DeFi"],
      desc: "Blockchain-based platform for digital bond issuance and portfolio tracking. Responsive React dashboard with real-time data. Reduced interaction complexity by ~25%.",
      color: "#22D3EE",
    },
    {
      title: "CertiFi: Secure Certificate Vault",
      badge: "PRJ202",
      tags: ["IPFS", "Smart Contracts", "Full Stack"],
      desc: "Decentralised certificate verification supporting 3+ user roles with 100% tamper-proof validation. Navigation complexity cut by ~30%.",
      color: "#A78BFA",
    },
    {
      title: "BlockSafe Identity",
      badge: "2024",
      tags: ["Blockchain", "QR Tracking", "Security"],
      desc: "System to detect counterfeit products via QR-based tracking and decentralised verification with tamper-proof authentication.",
      color: "#FACC15",
    },
    {
      title: "Bhutan Pet Adoption Center",
      badge: "PRJ303",
      tags: ["Blockchain", "Role-based", "Frontend"],
      desc: "Secure blockchain system for pet registration and adoption tracking with 100% data integrity and role-based workflows.",
      color: "#FB7185",
    },
    {
      title: "Phobjikha Resort Website",
      badge: "2025",
      tags: ["React", "Responsive", "UI/UX"],
      desc: "Responsive resort showcase website. Reduced navigation complexity by ~20% and boosted user engagement through behaviour-optimised UX.",
      color: "#A3E635",
    },
    {
      title: "TaxiCo — Taxi Booking Platform",
      badge: "PRJ101",
      tags: ["Team Lead", "Web App", "Frontend"],
      desc: "Web-based taxi booking platform with ride booking, driver profiles, and booking tracking. Led team as project lead.",
      color: "#22D3EE",
    },
  ],

  achievements: [
    {
      title: "72-Hour Hackathon Winner",
      org: "GCIT × GovTech × UNDP Bhutan",
      year: "2025",
      icon: "🏆",
      desc: "Led Team Zero Pixel to national victory, building a Legal Aid Data Management System improving access to justice in Bhutan.",
    },
    {
      title: "Industry Award — GCIT Hack!",
      org: "TashiCell × GCIT",
      year: "2022",
      icon: "🥇",
      desc: "Recognised for outstanding innovation and high-impact technical solution in a competitive hackathon environment.",
    },
    {
      title: "His Majesty's Academic Excellence Award",
      org: "Awarded by HM Jigme Khesar Namgyel Wangchuck",
      year: "2015–2016",
      icon: "👑",
      desc: "Overall class topper at both Khuruthang Middle Secondary and Punakha Central School.",
    },
  ],

  certifications: [
    { name: "AWS Academy — Cloud Foundations", issuer: "AWS Academy", date: "Oct 2024" },
    { name: "Google Analytics Certification", issuer: "Google", date: "Feb 2026" },
    { name: "Design a User Experience for Social Good & Prepare for Jobs", issuer: "Coursera", date: "Apr 2026" },
    { name: "Build Dynamic User Interfaces (UI) for Websites", issuer: "Coursera", date: "Apr 2026" },
    { name: "Create High-Fidelity Designs and Prototypes in Figma", issuer: "Coursera", date: "Mar 2026" },
    { name: "Google UX Design Professional Certificate: Conduct UX Research and Test Early Concepts", issuer: "Coursera", date: "Mar 2026" },
    { name: "Foundations of UX Design", issuer: "Google · Coursera", date: "Feb 2026" },
    { name: "UX Design Process: Empathize, Define, Ideate", issuer: "Google · Coursera", date: "Mar 2026" },
    { name: "Build Wireframes & Low-Fidelity Prototypes", issuer: "Google · Coursera", date: "Mar 2026" },
    { name: "Intro to Relational Databases & SQL", issuer: "Coursera", date: "Mar 2024" },
  ],

  education: [
    {
      degree: "BSc Computer Science",
      spec: "Blockchain Specialisation",
      school: "Gyalpozhing College of Information Technology",
      period: "Aug 2022 – Jun 2026",
      courses: ["Developing Decentralised Apps (CSB203)", "Programming for Blockchain Enterprise (CSB302)", "Tech Venture & Acceleration (ELE302)"],
    },
    {
      degree: "High School (Class XI & XII)",
      spec: "",
      school: "Ugyen Academy, Punakha",
      period: "Feb 2020 – Feb 2022",
      courses: [],
    },
  ],
};

const NAV = ["Home", "About", "Skills", "Experience", "Projects", "Achievements", "Contact"];

/* ─── Styles injected once ─── */
const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Sans:ital,wght@0,300;0,400;0,500;1,300&display=swap');
  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
  :root {
    --bg: #0F172A; --surface: rgba(248,250,252,.07); --surface2: rgba(34,211,238,.12); --surface3: rgba(167,139,250,.14);
    --gold: #FACC15; --teal: #22D3EE; --purple: #A78BFA;
    --text: #F8FAFC; --muted: rgba(226,232,240,.76); --faint: rgba(148,163,184,.18);
    --border: rgba(34,211,238,0.22); --border2: rgba(167,139,250,0.22);
    --glow-gold: 0 0 40px rgba(250,204,21,0.18); --glow-teal: 0 0 40px rgba(34,211,238,0.18);
    --font-head: 'Syne', sans-serif; --font-body: 'DM Sans', sans-serif;
    --nav-h: 96px;
  }
  html { scroll-behavior: smooth; }
  body { background: var(--bg); color: var(--text); font-family: var(--font-body); line-height: 1.7; overflow-x: hidden; }
  img { max-width:100%; }
  h1,h2,h3,h4 { font-family: var(--font-head); line-height: 1.15; }
  a { color: inherit; text-decoration: none; }
  .noise { background: rgba(15,23,42,.54); }
  p, li, .hero-sub, .timeline-company, .timeline-points li, .proj-desc, .ach-desc, .cert-meta, .contact-label {
    text-shadow: 0 1px 12px rgba(0,0,0,.45);
  }

  /* Animations */
  @keyframes fadeUp { from { opacity:0; transform:translateY(32px); } to { opacity:1; transform:translateY(0); } }
  @keyframes fadeIn { from { opacity:0; } to { opacity:1; } }
  @keyframes slideRight { from { width:0; } to { width:var(--w); } }
  @keyframes float { 0%,100% { transform:translateY(0); } 50% { transform:translateY(-12px); } }
  @keyframes pulse-ring { 0% { transform:scale(1); opacity:.6; } 100% { transform:scale(1.8); opacity:0; } }
  @keyframes spin-slow { from { transform:rotate(0deg); } to { transform:rotate(360deg); } }
  @keyframes drift { 0%,100% { transform:translate(0,0); } 33% { transform:translate(20px,-15px); } 66% { transform:translate(-10px,20px); } }

  .fade-up { animation: fadeUp .7s cubic-bezier(.16,1,.3,1) both; }
  .fade-up-1 { animation-delay:.1s; }
  .fade-up-2 { animation-delay:.2s; }
  .fade-up-3 { animation-delay:.3s; }
  .fade-up-4 { animation-delay:.4s; }
  .fade-in { animation: fadeIn .5s ease both; }

  /* Scrollbar */
  ::-webkit-scrollbar { width: 4px; }
  ::-webkit-scrollbar-track { background: var(--bg); }
  ::-webkit-scrollbar-thumb { background: var(--gold); border-radius: 4px; }

  /* Noise overlay */
  .noise::after {
    content:''; position:fixed; inset:0; pointer-events:none; z-index:999;
    background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.03'/%3E%3C/svg%3E");
    opacity:.4;
  }

  /* Nav */
  .nav { position:fixed; top:0; left:0; right:0; z-index:100; height:var(--nav-h); display:flex; align-items:center; justify-content:space-between; padding:0 clamp(1rem,5vw,5rem); transition:background .3s,backdrop-filter .3s; }
  .nav.scrolled { background:rgba(15,23,42,.88); backdrop-filter:blur(20px); border-bottom:1px solid var(--border); }
  .nav-logo { width:84px; height:84px; display:flex; align-items:center; }
  .nav-logo img { width:100%; height:auto; display:block; }
  .nav-links { display:flex; gap:clamp(.8rem,2vw,2rem); list-style:none; }
  .nav-links a { font-size:.85rem; font-weight:500; letter-spacing:.08em; text-transform:uppercase; color:var(--muted); transition:color .2s; position:relative; }
  .nav-links a::after { content:''; position:absolute; bottom:-4px; left:0; width:0; height:2px; background:var(--gold); transition:width .25s; border-radius:2px; }
  .nav-links a:hover,
  .nav-links a.active { color:var(--gold); }
  .nav-links a.active::after { width:100%; }
  .nav-right { display:flex; gap:1rem; align-items:center; }
  .hamburger { display:none; background:none; border:none; cursor:pointer; color:var(--text); font-size:1.4rem; min-width:44px; min-height:44px; line-height:1; }
  .mobile-menu { display:none; position:fixed; inset:0; background:var(--bg); z-index:300; flex-direction:column; align-items:center; justify-content:center; gap:2rem; }
  .mobile-menu.open { display:flex; animation:fadeIn .25s ease; }
  .mobile-menu a { font-family:var(--font-head); font-size:2rem; font-weight:700; color:var(--muted); transition:color .2s; }
  .mobile-menu a:hover { color:var(--gold); }
  .mobile-close { position:absolute; top:1.25rem; right:5%; width:48px; height:48px; display:grid; place-items:center; background:rgba(248,250,252,.08); border:1px solid var(--border); border-radius:12px; color:var(--text); font-size:1.35rem; cursor:pointer; z-index:301; }

  /* Section */
  section { min-height:100vh; padding:calc(var(--nav-h) + 60px) clamp(1.1rem,5vw,5rem) 80px; position:relative; }
  .section-label { font-size:.75rem; font-weight:600; letter-spacing:.2em; text-transform:uppercase; color:var(--gold); margin-bottom:.75rem; }
  .section-title { font-size:clamp(2rem,5vw,3.5rem); font-weight:800; color:var(--text); margin-bottom:1rem; }
  .section-line { width:60px; height:3px; background:linear-gradient(90deg,var(--gold),var(--teal)); border-radius:3px; margin-bottom:3rem; }
  .grid-2 { display:grid; grid-template-columns:repeat(auto-fit,minmax(min(280px,100%),1fr)); gap:1.5rem; }
  .grid-3 { display:grid; grid-template-columns:repeat(auto-fit,minmax(min(240px,100%),1fr)); gap:1.5rem; }
  .about-grid, .skills-grid, .experience-grid { display:grid; gap:4rem; align-items:start; min-width:0; }
  .about-grid { grid-template-columns:1fr 1fr; align-items:center; }
  .skills-grid { grid-template-columns:1.2fr 1fr; }
  .experience-grid { grid-template-columns:1fr 1fr; }

  /* Cards */
  .card { background:var(--surface); border:1px solid var(--border); border-radius:16px; padding:1.5rem; transition:transform .25s,border-color .25s,box-shadow .25s; min-width:0; }
  .card:hover { transform:translateY(-4px); border-color:var(--gold); box-shadow:var(--glow-gold); }
  .card-teal:hover { border-color:var(--teal); box-shadow:var(--glow-teal); }

  /* Hero */
  #home { min-height:100vh; display:flex; align-items:center; padding-top:var(--nav-h); position:relative; overflow:hidden; }
  .hero-orb { position:absolute; border-radius:50%; filter:blur(80px); pointer-events:none; }
  .hero-grid { display:grid; grid-template-columns:minmax(0,1fr) minmax(280px,.8fr); gap:clamp(2rem,5vw,4rem); align-items:center; width:100%; max-width:1280px; margin:0 auto; }
  .hero-tag { display:inline-flex; align-items:center; gap:.5rem; background:var(--surface); border:1px solid var(--border); border-radius:99px; padding:.4rem 1rem; font-size:.8rem; color:var(--gold); margin-bottom:1.5rem; }
  .hero-tag span { width:6px; height:6px; border-radius:50%; background:var(--gold); animation:pulse-ring 2s ease infinite; }
  .hero-name { font-size:clamp(2.7rem,7vw,5rem); font-weight:800; line-height:1.05; overflow-wrap:normal; word-break:normal; }
  .hero-name span { white-space:nowrap; }
  .hero-name .gold { background:linear-gradient(135deg,var(--gold) 20%,#FB7185); -webkit-background-clip:text; -webkit-text-fill-color:transparent; }
  .hero-name .teal { background:linear-gradient(135deg,var(--teal),var(--purple)); -webkit-background-clip:text; -webkit-text-fill-color:transparent; }
  .hero-sub { font-size:clamp(.95rem,2.3vw,1.1rem); color:var(--muted); margin:1rem 0 2rem; line-height:1.6; max-width:480px; }
  .hero-btns { display:flex; gap:1rem; flex-wrap:wrap; }
  .btn-primary { background:linear-gradient(135deg,var(--teal),var(--purple)); color:var(--bg); font-weight:700; padding:.8rem 2rem; border-radius:99px; border:none; cursor:pointer; font-family:var(--font-head); font-size:.9rem; letter-spacing:.05em; transition:transform .2s,box-shadow .2s; box-shadow:0 4px 20px rgba(34,211,238,.25); }
  .btn-primary:hover { transform:translateY(-2px); box-shadow:0 8px 30px rgba(167,139,250,.32); }
  .btn-outline { background:transparent; color:var(--teal); font-weight:600; padding:.8rem 2rem; border-radius:99px; border:1.5px solid var(--teal); cursor:pointer; font-family:var(--font-head); font-size:.9rem; letter-spacing:.05em; transition:all .2s; }
  .btn-outline:hover { background:var(--teal); color:var(--bg); }
  .hero-visual { display:flex; align-items:center; justify-content:center; position:relative; }
  .avatar-ring { width:clamp(220px,28vw,300px); height:clamp(220px,28vw,300px); border-radius:50%; background:linear-gradient(135deg,var(--gold),var(--teal)); padding:3px; animation:spin-slow 12s linear infinite; position:relative; }
  .avatar-inner { width:100%; height:100%; border-radius:50%; object-fit:cover; animation:spin-slow 12s linear infinite reverse; }
  .floating-badge { position:absolute; background:var(--surface); border:1px solid var(--border); border-radius:12px; padding:.6rem 1rem; font-size:.8rem; font-weight:600; white-space:nowrap; box-shadow:0 8px 24px rgba(0,0,0,.3); }
  .floating-badge .dot { display:inline-block; width:8px; height:8px; border-radius:50%; margin-right:.4rem; }
  .stats-row { display:grid; grid-template-columns:repeat(3,1fr); gap:1rem; margin-top:3rem; }
  .stat { background:var(--surface); border:1px solid var(--border); border-radius:12px; padding:1.2rem; text-align:center; }
  .stat-num { font-family:var(--font-head); font-size:2rem; font-weight:800; background:linear-gradient(135deg,var(--gold),var(--teal)); -webkit-background-clip:text; -webkit-text-fill-color:transparent; }
  .stat-lbl { font-size:.75rem; color:var(--muted); margin-top:.2rem; }

  /* Skills */
  .skill-bar-wrap { margin-bottom:1.2rem; }
  .skill-label { display:flex; justify-content:space-between; font-size:.85rem; margin-bottom:.4rem; }
  .skill-track { background:var(--faint); border-radius:99px; height:6px; overflow:hidden; }
  .skill-fill { height:100%; border-radius:99px; transition:width 1.2s cubic-bezier(.16,1,.3,1); }
  .soft-tag { display:inline-flex; align-items:center; gap:.4rem; background:var(--surface2); border:1px solid var(--border2); border-radius:99px; padding:.4rem 1rem; font-size:.82rem; color:var(--teal); margin:.3rem; }

  /* Timeline */
  .timeline { position:relative; padding-left:2.5rem; }
  .timeline::before { content:''; position:absolute; left:10px; top:0; bottom:0; width:2px; background:linear-gradient(180deg,var(--gold),var(--teal),transparent); border-radius:2px; }
  .timeline-item { position:relative; margin-bottom:2.5rem; }
  .timeline-dot { position:absolute; left:-2.1rem; top:.3rem; width:20px; height:20px; border-radius:50%; background:var(--gold); border:3px solid var(--bg); display:flex; align-items:center; justify-content:center; font-size:.65rem; box-shadow:0 0 12px rgba(250,204,21,.5); }
  .timeline-period { font-size:.75rem; letter-spacing:.08em; text-transform:uppercase; color:var(--gold); margin-bottom:.3rem; }
  .timeline-role { font-family:var(--font-head); font-size:1.15rem; font-weight:700; }
  .timeline-company { font-size:.88rem; color:var(--muted); margin-bottom:.8rem; }
  .timeline-points { list-style:none; }
  .timeline-points li { font-size:.88rem; color:var(--muted); padding:.25rem 0; padding-left:1rem; position:relative; }
  .timeline-points li::before { content:'→'; position:absolute; left:0; color:var(--teal); font-size:.75rem; top:.3rem; }

  /* Project cards */
  .proj-card { background:var(--surface); border:1px solid var(--faint); border-radius:16px; padding:1.5rem; transition:transform .25s,border-color .25s,box-shadow .25s; cursor:default; overflow:hidden; position:relative; min-width:0; }
  .proj-card::before { content:''; position:absolute; top:0; left:0; right:0; height:3px; background:linear-gradient(90deg,var(--accent-a),var(--accent-b)); border-radius:16px 16px 0 0; }
  .proj-card:hover { transform:translateY(-6px); border-color:var(--accent-a); box-shadow:0 12px 40px rgba(0,0,0,.25); }
  .proj-badge { display:inline-block; background:var(--surface2); border-radius:99px; padding:.25rem .75rem; font-size:.72rem; color:var(--muted); margin-bottom:.75rem; }
  .proj-title { font-family:var(--font-head); font-size:1.1rem; font-weight:700; margin-bottom:.6rem; }
  .proj-desc { font-size:.85rem; color:var(--muted); line-height:1.65; margin-bottom:1rem; }
  .tag { display:inline-block; background:var(--faint); border-radius:99px; padding:.2rem .65rem; font-size:.72rem; margin:.2rem .1rem; color:var(--muted); }

  /* Achievement */
  .ach-card { background:var(--surface); border:1px solid var(--border); border-radius:16px; padding:1.5rem; display:flex; gap:1rem; align-items:flex-start; transition:transform .25s,box-shadow .25s; }
  .ach-card:hover { transform:translateY(-3px); box-shadow:var(--glow-gold); }
  .ach-icon { font-size:2.2rem; flex-shrink:0; }
  .ach-year { font-size:.72rem; letter-spacing:.1em; text-transform:uppercase; color:var(--gold); }
  .ach-title { font-family:var(--font-head); font-size:1rem; font-weight:700; margin:.2rem 0; }
  .ach-org { font-size:.8rem; color:var(--muted); margin-bottom:.5rem; }
  .ach-desc { font-size:.83rem; color:var(--muted); line-height:1.6; }

  /* Cert grid */
  .cert-card { background:var(--surface); border:1px solid var(--border2); border-radius:12px; padding:1.1rem 1.3rem; display:flex; align-items:flex-start; gap:1rem; transition:transform .2s,border-color .2s; min-width:0; }
  .cert-card:hover { transform:translateY(-2px); border-color:var(--teal); }
  .cert-icon { width:36px; height:36px; border-radius:8px; background:rgba(34,211,238,.14); display:flex; align-items:center; justify-content:center; font-size:1.1rem; flex-shrink:0; }
  .cert-card > div:last-child { min-width:0; }
  .cert-name { font-size:.87rem; font-weight:500; line-height:1.35; overflow-wrap:anywhere; }
  .cert-meta { font-size:.75rem; color:var(--muted); line-height:1.4; margin-top:.2rem; }

  /* Contact */
  .contact-grid { display:grid; grid-template-columns:1fr 1fr; gap:3rem; align-items:center; }
  .contact-item { display:flex; align-items:center; gap:1rem; padding:1rem; background:var(--surface); border:1px solid var(--border); border-radius:12px; margin-bottom:1rem; transition:border-color .2s; color:inherit; text-decoration:none; }
  .contact-item:hover { border-color:var(--gold); }
  .contact-icon { width:42px; height:42px; border-radius:10px; display:flex; align-items:center; justify-content:center; font-size:1.2rem; flex-shrink:0; }
  .contact-label { font-size:.72rem; text-transform:uppercase; letter-spacing:.08em; color:var(--muted); }
  .contact-val { font-size:.92rem; font-weight:500; overflow-wrap:anywhere; }
  .big-letter { font-family:var(--font-head); font-size:clamp(5rem,15vw,12rem); font-weight:800; line-height:1; opacity:.04; position:absolute; right:0; bottom:0; pointer-events:none; }

  /* Responsive */
  @media (max-width:1180px) {
    .nav-links a { font-size:.76rem; letter-spacing:.06em; }
  }
  @media (max-width:900px) {
    :root { --nav-h:84px; }
    .hero-grid { grid-template-columns:1fr; text-align:center; gap:2rem; }
    .hero-sub { margin-left:auto; margin-right:auto; }
    .hero-btns { justify-content:center; }
    .hero-visual { order:-1; }
    .hero-visual > div { display:flex; flex-direction:column; align-items:center; gap:.7rem; }
    .avatar-ring { width:clamp(180px,48vw,240px); height:clamp(180px,48vw,240px); animation:none; }
    .avatar-inner { animation:none; }
    .floating-badge { position:static; display:inline-flex; align-items:center; justify-content:center; width:min(100%,260px); white-space:normal; }
    .about-grid, .skills-grid, .experience-grid { grid-template-columns:1fr; gap:2.5rem; }
    .contact-grid { grid-template-columns:1fr; }
    .nav-links { display:none; }
    .hamburger { display:block; }
    .stats-row { grid-template-columns:repeat(3,1fr); }
    section[id] { padding:calc(var(--nav-h) + 48px) clamp(1rem,5vw,2rem) 64px !important; }
  }
  @media (max-width:540px) {
    :root { --nav-h:80px; }
    section[id] { min-height:auto; padding:calc(var(--nav-h) + 34px) 1rem 56px !important; }
    #home { min-height:100svh; }
    .nav-logo { width:68px; height:68px; }
    .mobile-menu { gap:1.25rem; padding:5rem 1rem 2rem; }
    .mobile-menu a { font-size:clamp(1.35rem,8vw,1.9rem); }
    .hero-tag { font-size:.74rem; padding:.35rem .8rem; }
    .hero-name { font-size:clamp(2rem,13vw,4rem); }
    .hero-btns { flex-direction:column; align-items:stretch; }
    .btn-primary, .btn-outline { width:100%; text-align:center; padding:.78rem 1rem; }
    .stats-row { grid-template-columns:1fr; gap:.75rem; margin-top:2rem; }
    .stat { padding:1rem; }
    .section-line { margin-bottom:2rem; }
    .card, .proj-card, .ach-card, .cert-card { padding:1rem; border-radius:12px; }
    .timeline { padding-left:1.8rem; }
    .timeline-dot { left:-1.65rem; width:18px; height:18px; font-size:.58rem; }
    .ach-card { gap:.75rem; }
    .ach-icon { font-size:1.7rem; }
    .contact-item { align-items:flex-start; padding:.85rem; }
  }
  @media (max-width:360px) {
    .hero-name { font-size:2rem; }
    .section-title { font-size:1.75rem; }
    .skill-label { gap:.75rem; align-items:flex-start; }
  }
`;

/* ─── Sub-components ─── */

function Nav({ active }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);
  const scroll = (id) => {
    setOpen(false);
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: "smooth" });
  };
  return (
    <>
      <nav className={`nav ${scrolled ? "scrolled" : ""}`}>
          <div className="nav-logo">
          <img src={logoImg} alt="Logo" />
        </div>
        <ul className="nav-links">
          {NAV.map((n) => (
            <li key={n}>
              <a href={`#${n.toLowerCase()}`} className={active === n.toLowerCase() ? "active" : ""} onClick={(e) => { e.preventDefault(); scroll(n); }}>
                {n}
              </a>
            </li>
          ))}
        </ul>
        <div className="nav-right">
          <button className="hamburger" type="button" aria-label="Open menu" onClick={() => setOpen(true)}>{"\u2630"}</button>
        </div>
      </nav>
      <div className={`mobile-menu ${open ? "open" : ""}`}>
        <button className="mobile-close" type="button" aria-label="Close menu" onClick={() => setOpen(false)}>{"\u00d7"}</button>
        {NAV.map((n) => <a key={n} href={`#${n.toLowerCase()}`} onClick={(e) => { e.preventDefault(); scroll(n); }}>{n}</a>)}
      </div>
    </>
  );
}

function Hero() {
  return (
    <section id="home">
      {/* Orbs */}
      <div className="hero-orb" style={{ width: 500, height: 500, background: "radial-gradient(circle,rgba(34,211,238,.14),transparent 70%)", top: -100, left: -100 }} />
      <div className="hero-orb" style={{ width: 400, height: 400, background: "radial-gradient(circle,rgba(167,139,250,.14),transparent 70%)", bottom: 0, right: "10%" }} />

      <div className="hero-grid">
        <div>
          <div className="hero-tag fade-up">
            <span /> Available for opportunities
          </div>
          <h1 className="hero-name fade-up fade-up-1">
            <div><span className="gold">Tandin</span></div>
            <div><span className="gold">Pema</span> <span className="teal">Gyalmo</span></div>
          </h1>
          <p className="hero-sub fade-up fade-up-2" style={{ color: "var(--muted)", fontStyle: "italic" }}>
            Blockchain Developer · UI/UX Designer · Frontend Engineer<br />
            <span style={{ color: "var(--text)", fontStyle: "normal", fontSize: ".95rem" }}>Building the decentralised future — one smart contract at a time.</span>
          </p>
          <div className="hero-btns fade-up fade-up-3">
            <a className="btn-primary" href={cvPdf} download="Tandin_Pema_Gyalmo_CV.pdf">
              Download CV ⬇
            </a>
            <button className="btn-outline" onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}>
              View Projects
            </button>
          </div>
          <div className="stats-row fade-up fade-up-4">
            {[["4+", "Projects Built"], ["2×", "Hackathon Winner"], ["6+", "Certifications"]].map(([n, l]) => (
              <div key={l} className="stat">
                <div className="stat-num">{n}</div>
                <div className="stat-lbl">{l}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="hero-visual fade-in">
          <div style={{ position: "relative" }}>
            <div className="avatar-ring">
              <img src={profileImg} className="avatar-inner" alt="Profile" />
            </div>
            <div className="floating-badge" style={{ top: "5%", right: "-20%", borderColor: "rgba(34,211,238,.36)" }}>
              <span className="dot" style={{ background: "#22D3EE" }} />Solidity · Ethereum
            </div>
            <div className="floating-badge" style={{ bottom: "10%", left: "-25%", borderColor: "rgba(167,139,250,.36)" }}>
              <span className="dot" style={{ background: "#A78BFA" }} />React · Figma
            </div>
            <div className="floating-badge" style={{ bottom: "35%", right: "-30%", borderColor: "rgba(250,204,21,.38)" }}>
              <span className="dot" style={{ background: "#FACC15" }} />Hyperledger
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" style={{ minHeight: "auto", padding: "100px 5%" }}>
      <div className="fade-up">
        <div className="section-label">Who I Am</div>
        <h2 className="section-title">About Me</h2>
        <div className="section-line" />
      </div>
      <div className="about-grid">
        <div className="fade-up fade-up-1">
          <p style={{ color: "var(--muted)", lineHeight: 1.85, marginBottom: "1.5rem", fontSize: ".97rem" }}>
            {CV.profile}
          </p>
          <p style={{ color: "var(--muted)", lineHeight: 1.85, fontSize: ".97rem" }}>
            Based in <strong style={{ color: "var(--gold)" }}>Thimphu, Bhutan</strong>, I combine a deep passion for blockchain technology with a keen eye for user experience design. I believe the best decentralised products are not just technically sound — they are also beautiful and intuitive to use.
          </p>
          <div style={{ marginTop: "2rem", display: "flex", gap: "1rem", flexWrap: "wrap" }}>
            {CV.education.map((e) => (
              <div key={e.degree} className="card" style={{ flex: "1", minWidth: "200px" }}>
                <div style={{ fontSize: ".72rem", color: "var(--teal)", letterSpacing: ".08em", textTransform: "uppercase", marginBottom: ".4rem" }}>{e.period}</div>
                <div style={{ fontFamily: "var(--font-head)", fontWeight: 700, fontSize: ".95rem", marginBottom: ".2rem" }}>{e.degree}</div>
                {e.spec && <div style={{ fontSize: ".8rem", color: "var(--gold)" }}>{e.spec}</div>}
                <div style={{ fontSize: ".78rem", color: "var(--muted)", marginTop: ".3rem" }}>{e.school}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="fade-up fade-up-2">
          <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "20px", padding: "2rem" }}>
            <div style={{ fontFamily: "var(--font-head)", fontWeight: 700, marginBottom: "1.5rem", fontSize: "1.1rem" }}>Quick Facts</div>
            {[
              ["🎓", "Degree", "BSc CS — Blockchain, GCIT (2026)"],
              ["📍", "Location", "Thimphu, Bhutan"],
              ["💼", "Experience", "Marketing Manager + IT Audit Intern"],
              ["🏆", "Hackathons", "2× Award Winner"],
              ["🌐", "Languages", "Dzongkha · Sharchop · English"],
              ["☁️", "Cloud", "AWS Certified (Cloud Foundations)"],
            ].map(([icon, lbl, val]) => (
              <div key={lbl} style={{ display: "flex", gap: "1rem", alignItems: "center", padding: ".7rem 0", borderBottom: "1px solid var(--faint)" }}>
                <span style={{ fontSize: "1.2rem", width: "28px", textAlign: "center" }}>{icon}</span>
                <div>
                  <div style={{ fontSize: ".72rem", color: "var(--muted)", textTransform: "uppercase", letterSpacing: ".06em" }}>{lbl}</div>
                  <div style={{ fontSize: ".88rem", fontWeight: 500 }}>{val}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Skills({ animate }) {
  return (
    <section id="skills" style={{ minHeight: "auto", padding: "100px 5%", background: "linear-gradient(180deg,var(--surface) 0%,var(--bg) 100%)" }}>
      <div className="fade-up">
        <div className="section-label">What I Know</div>
        <h2 className="section-title">Skills & Expertise</h2>
        <div className="section-line" />
      </div>
      <div className="skills-grid">
        <div className="fade-up fade-up-1">
          <div style={{ fontFamily: "var(--font-head)", fontWeight: 700, marginBottom: "1.5rem", fontSize: "1rem", color: "var(--muted)", textTransform: "uppercase", letterSpacing: ".1em" }}>Technical Proficiency</div>
          {CV.skills.map((s) => (
            <div className="skill-bar-wrap" key={s.name}>
              <div className="skill-label">
                <span style={{ fontWeight: 500, fontSize: ".88rem" }}>{s.name}</span>
                <span style={{ color: s.color, fontWeight: 700, fontSize: ".85rem" }}>{s.level}%</span>
              </div>
              <div className="skill-track">
                <div className="skill-fill" style={{ width: animate ? `${s.level}%` : "0%", background: `linear-gradient(90deg,${s.color}CC,${s.color})` }} />
              </div>
            </div>
          ))}
        </div>
        <div className="fade-up fade-up-2">
          <div style={{ fontFamily: "var(--font-head)", fontWeight: 700, marginBottom: "1.5rem", fontSize: "1rem", color: "var(--muted)", textTransform: "uppercase", letterSpacing: ".1em" }}>Platforms & Tools</div>
          <div style={{ display: "flex", flexWrap: "wrap", marginBottom: "2.5rem" }}>
            {["Solidity", "Ethereum", "Hyperledger Fabric", "React.js", "Figma", "Canva", "JavaScript", "HTML/CSS", "IPFS", "Smart Contracts", "AWS", "SQL", "Git", "Sui Network"].map((t) => (
              <span key={t} style={{ display: "inline-block", background: "var(--surface2)", border: "1px solid var(--border)", borderRadius: "99px", padding: ".3rem .85rem", fontSize: ".78rem", margin: ".25rem", color: "var(--text)" }}>{t}</span>
            ))}
          </div>
          <div style={{ fontFamily: "var(--font-head)", fontWeight: 700, marginBottom: "1rem", fontSize: "1rem", color: "var(--muted)", textTransform: "uppercase", letterSpacing: ".1em" }}>Soft Skills</div>
          <div>
            {CV.softSkills.map((s) => (
              <span key={s} className="soft-tag">✦ {s}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" style={{ minHeight: "auto", padding: "100px 5%" }}>
      <div className="fade-up">
        <div className="section-label">Where I've Worked</div>
        <h2 className="section-title">Experience</h2>
        <div className="section-line" />
      </div>
      <div className="experience-grid">
        <div className="fade-up fade-up-1">
          <div style={{ fontFamily: "var(--font-head)", fontWeight: 700, marginBottom: "1.5rem", color: "var(--gold)", fontSize: ".85rem", letterSpacing: ".12em", textTransform: "uppercase" }}>Work & Internship</div>
          <div className="timeline">
            {CV.experience.map((e) => (
              <div key={e.role} className="timeline-item">
                <div className="timeline-dot">{e.icon}</div>
                <div className="timeline-period">{e.period}</div>
                <div className="timeline-role">{e.role}</div>
                <div className="timeline-company">{e.company} · {e.type}</div>
                <ul className="timeline-points">
                  {e.points.map((p) => <li key={p}>{p}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="fade-up fade-up-2">
          <div style={{ fontFamily: "var(--font-head)", fontWeight: 700, marginBottom: "1.5rem", color: "var(--teal)", fontSize: ".85rem", letterSpacing: ".12em", textTransform: "uppercase" }}>Leadership & Volunteering</div>
          <div className="timeline">
            {[
              { role: "Vice President", company: "Integrity Club · GCIT", period: "Feb 2024 – Nov 2024", icon: "🎯", points: ["Led and coordinated club activities for 60+ members", "Promoted integrity and academic honesty on campus", "Mentored junior members and delegated tasks effectively"] },
              { role: "Team Lead — TaxiCo", company: "First-Year Project · GCIT", period: "Feb – Jun 2023", icon: "🚖", points: ["Led team to develop TaxiCo, a web-based taxi booking platform", "Designed wireframes, user flows, and responsive pages"] },
              { role: "Environmental Volunteer", company: "Touching The Earth × World Food Forum", period: "March 2026", icon: "🌿", points: ["Led litter collection along streams and forest areas in Thimphu", "Collaborated with 50+ volunteers on community-driven initiative"] },
            ].map((e) => (
              <div key={e.role} className="timeline-item">
                <div className="timeline-dot" style={{ background: "var(--teal)", boxShadow: "0 0 12px rgba(34,211,238,.5)" }}>{e.icon}</div>
                <div className="timeline-period" style={{ color: "var(--teal)" }}>{e.period}</div>
                <div className="timeline-role">{e.role}</div>
                <div className="timeline-company">{e.company}</div>
                <ul className="timeline-points">
                  {e.points.map((p) => <li key={p}>{p}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const COLORS = ["#22D3EE", "#A78BFA", "#FACC15", "#FB7185", "#A3E635", "#38BDF8"];

function Projects() {
  return (
    <section id="projects" style={{ minHeight: "auto", padding: "100px 5%", background: "linear-gradient(180deg,var(--bg) 0%,var(--surface) 100%)" }}>
      <div className="fade-up">
        <div className="section-label">What I've Built</div>
        <h2 className="section-title">Projects</h2>
        <div className="section-line" />
      </div>
      <div className="grid-3">
        {CV.projects.map((p, i) => {
          const c = COLORS[i % COLORS.length];
          return (
            <div key={p.title} className="proj-card fade-up" style={{ "--accent-a": c, "--accent-b": COLORS[(i + 1) % COLORS.length], animationDelay: `${i * 0.08}s` }}>
              <div className="proj-badge">{p.badge}</div>
              <div className="proj-title" style={{ color: c }}>{p.title}</div>
              <p className="proj-desc">{p.desc}</p>
              <div>{p.tags.map((t) => <span key={t} className="tag">{t}</span>)}</div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

function Achievements() {
  return (
    <section id="achievements" style={{ minHeight: "auto", padding: "100px 5%" }}>
      <div className="fade-up">
        <div className="section-label">Recognition</div>
        <h2 className="section-title">Achievements & Certifications</h2>
        <div className="section-line" />
      </div>

      <div style={{ marginBottom: "3rem" }}>
        <div style={{ fontFamily: "var(--font-head)", fontWeight: 700, marginBottom: "1.5rem", fontSize: ".85rem", letterSpacing: ".12em", textTransform: "uppercase", color: "var(--gold)" }}>Awards & Competitions</div>
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          {CV.achievements.map((a) => (
            <div key={a.title} className="ach-card fade-up">
              <div className="ach-icon">{a.icon}</div>
              <div>
                <div className="ach-year">{a.year}</div>
                <div className="ach-title">{a.title}</div>
                <div className="ach-org">{a.org}</div>
                <div className="ach-desc">{a.desc}</div>
              </div>
            </div>
          ))}
          {/* Participations */}
          <div className="ach-card fade-up">
            <div className="ach-icon">🌐</div>
            <div>
              <div className="ach-year">Sept 2025</div>
              <div className="ach-title">Edge City Bhutan: Ideas Exchange</div>
              <div className="ach-org">Thimphu, Bhutan</div>
              <div className="ach-desc">Attended lightning talks and roundtables with global leaders on AI, blockchain, design, and innovation. Engaged with international builders and founders.</div>
            </div>
          </div>
          <div className="ach-card fade-up">
            <div className="ach-icon">👩‍💻</div>
            <div>
              <div className="ach-year">April 2026</div>
              <div className="ach-title">Women's Hackathon 2026 — Participant</div>
              <div className="ach-org">MoICE & UNDP Bhutan · Thimphu</div>
              <div className="ach-desc">Designed community-driven solutions for after-school childcare under "By Women, For Women." Applied design thinking, Lean Canvas, and pitching skills.</div>
            </div>
          </div>
        </div>
      </div>

      <div>
        <div style={{ fontFamily: "var(--font-head)", fontWeight: 700, marginBottom: "1.5rem", fontSize: ".85rem", letterSpacing: ".12em", textTransform: "uppercase", color: "var(--teal)" }}>Certifications</div>
        <div className="grid-2">
          {CV.certifications.map((c) => (
            <div key={c.name} className="cert-card fade-up">
              <div className="cert-icon">🎓</div>
              <div>
                <div className="cert-name">{c.name}</div>
                <div className="cert-meta">{c.issuer} · {c.date}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const getContactHref = (label) => {
    if (label === "Email") return `mailto:${CV.email}`;
    if (label === "Phone") return `tel:${CV.phone.replace(/\s/g, "")}`;
    if (label === "LinkedIn") return CV.linkedin;
    return undefined;
  };

  return (
    <section id="contact" style={{ minHeight: "auto", padding: "100px 5% 80px", position: "relative", overflow: "hidden", background: "linear-gradient(180deg,var(--surface) 0%,var(--bg) 100%)" }}>
      <div className="big-letter">HELLO</div>
      <div className="fade-up">
        <div className="section-label">Get In Touch</div>
        <h2 className="section-title">Let's Work Together</h2>
        <div className="section-line" />
      </div>
      <div className="contact-grid">
        <div className="fade-up fade-up-1">
          <p style={{ color: "var(--muted)", lineHeight: 1.85, marginBottom: "2rem", maxWidth: "440px" }}>
            I'm actively looking for exciting opportunities in blockchain development, UI/UX design, or frontend engineering. Whether you have a project in mind, a team to join, or just want to connect — my inbox is open!
          </p>
          {[
            { icon: "✉️", label: "Email", val: CV.email, bg: "rgba(250,204,21,.14)" },
            { icon: "📞", label: "Phone", val: CV.phone, bg: "rgba(34,211,238,.14)" },
            { icon: "📍", label: "Location", val: CV.location, bg: "rgba(251,113,133,.14)" },
            { icon: "💼", label: "LinkedIn", val: "tandinpemagyalmo", bg: "rgba(167,139,250,.14)" },
          ].map(({ icon, label, val, bg }) => {
            const href = getContactHref(label);
            const ItemTag = href ? "a" : "div";
            const isExternal = label === "LinkedIn";

            return (
            <ItemTag
              key={label}
              className="contact-item"
              href={href}
              target={isExternal ? "_blank" : undefined}
              rel={isExternal ? "noreferrer" : undefined}
              aria-label={href ? `${label}: ${val}` : undefined}
            >
              <div className="contact-icon" style={{ background: bg }}>{icon}</div>
              <div>
                <div className="contact-label">{label}</div>
                <div className="contact-val">{val}</div>
              </div>
            </ItemTag>
            );
          })}
        </div>
        <div className="fade-up fade-up-2">
          <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "20px", padding: "2.5rem", textAlign: "center" }}>
            <div style={{ fontSize: "3.5rem", marginBottom: "1rem" }}>🤝</div>
            <h3 style={{ fontFamily: "var(--font-head)", fontSize: "1.4rem", fontWeight: 800, marginBottom: ".75rem" }}>Open to Opportunities</h3>
            <p style={{ color: "var(--muted)", fontSize: ".9rem", lineHeight: 1.7, marginBottom: "2rem" }}>
              Blockchain development · UI/UX design · Frontend engineering · Internships · Collaborations
            </p>
            <a href={`mailto:${CV.email}`}>
              <button className="btn-primary" style={{ width: "100%", fontSize: "1rem" }}>
                Send Me an Email →
              </button>
            </a>
            <div style={{ marginTop: "1.5rem", display: "flex", gap: "1rem", justifyContent: "center" }}>
              <a href={CV.linkedin} target="_blank" rel="noreferrer">
                <button className="btn-outline" style={{ fontSize: ".85rem", padding: ".6rem 1.4rem" }}>LinkedIn ↗</button>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─── Root App ─── */
export default function App() {
  const [active, setActive] = useState("home");
  const [animateBars, setAnimateBars] = useState(false);
  const [pageHeight, setPageHeight] = useState("100vh");
  const [dotConfig, setDotConfig] = useState({
    dotSize: 4,
    gap: 22,
    proximity: 120,
    shockRadius: 250,
    shockStrength: 5,
  });
  const skillsRef = useRef(null);
  const contentRef = useRef(null);

  // Inject CSS once
  useEffect(() => {
    const style = document.createElement("style");
    style.textContent = CSS;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  // Track active section
  useEffect(() => {
    const handler = () => {
      const sections = NAV.map((n) => n.toLowerCase());
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 120) {
          setActive(id);
          break;
        }
      }
    };
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  // Animate skill bars when section visible
  useEffect(() => {
    const obs = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) setAnimateBars(true); }, { threshold: 0.2 });
    const el = document.getElementById("skills");
    if (el) obs.observe(el);
    return () => obs.disconnect();
  }, []);

  // Keep the dot canvas as tall as the content, which ends at Contact.
  useEffect(() => {
    const updatePageHeight = () => {
      const height = Math.max(contentRef.current?.offsetHeight || 0, window.innerHeight);
      setPageHeight(`${height}px`);
    };

    updatePageHeight();

    const resizeObserver = new ResizeObserver(updatePageHeight);
    if (contentRef.current) resizeObserver.observe(contentRef.current);
    window.addEventListener("resize", updatePageHeight);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("resize", updatePageHeight);
    };
  }, []);

  // Scale the background pattern so it feels balanced on phones, tablets, and desktops.
  useEffect(() => {
    const updateDots = () => {
      const width = window.innerWidth;
      if (width <= 540) {
        setDotConfig({ dotSize: 2.5, gap: 18, proximity: 70, shockRadius: 120, shockStrength: 2.5 });
      } else if (width <= 900) {
        setDotConfig({ dotSize: 3, gap: 20, proximity: 90, shockRadius: 170, shockStrength: 3.5 });
      } else {
        setDotConfig({ dotSize: 4, gap: 22, proximity: 120, shockRadius: 250, shockStrength: 5 });
      }
    };

    updateDots();
    window.addEventListener("resize", updateDots);
    return () => window.removeEventListener("resize", updateDots);
  }, []);

  return (
    <div style={{ position: 'relative', width: '100%', minHeight: '100vh' }}>
      <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: pageHeight, zIndex: 0, pointerEvents: 'none', overflow: 'hidden', opacity: 0.42 }}>
        <DotGrid
          dotSize={dotConfig.dotSize}
          gap={dotConfig.gap}
          baseColor="#22D3EE"
          activeColor="#A3E635"
          proximity={dotConfig.proximity}
          shockRadius={dotConfig.shockRadius}
          shockStrength={dotConfig.shockStrength}
          resistance={750}
          returnDuration={1.5}
        />
      </div>
      <div ref={contentRef} className="noise" style={{ position: 'relative', zIndex: 10 }}>
        <Nav active={active} />
        <Hero />
        <About />
        <Skills animate={animateBars} />
        <Experience />
        <Projects />
        <Achievements />
        <Contact />
      </div>
    </div>
  );
}
