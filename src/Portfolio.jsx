import { useState, useEffect, useRef } from "react";
import {
  Github,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  ExternalLink,
  ShieldCheck,
  TerminalSquare,
  ChevronRight,
  Sun,
  Moon,
} from "lucide-react";
import AVATAR from "./avatar.js";

const LOG_LINES = [
  { tag: "BOOT", text: "iniciando sessão — Carlos Eduardo Cabral de Melo Neto" },
  { tag: "INFO", text: "Bacharel em Sistemas de Informação — UNINASSAU (2022–2025)" },
  { tag: "INFO", text: "Pós-graduação em Cibersegurança — CESAR School (em andamento)" },
  { tag: "SCAN", text: "password-strength-checker.py :: entropia + bcrypt → OK" },
  { tag: "SCAN", text: "brute-force-login/lab :: vulnerabilidades mapeadas" },
  { tag: "WATCH", text: "CyberGuard SIEM/SOAR :: eventos renderizados em tempo real" },
  { tag: "DEPLOY", text: "fastapi-aws-users-api :: auth + versionamento → OK" },
  { tag: "STATUS", text: "perfil: analítico · organizado · colaborativo" },
  { tag: "STATUS", text: "inglês avançado · disponível para SOC / Blue Team" },
];

function useTypedLog() {
  const [visible, setVisible] = useState([]);
  const idxRef = useRef(0);

  useEffect(() => {
    let timeout;
    let cancelled = false;

    const step = () => {
      if (cancelled) return;
      idxRef.current += 1;
      setVisible(LOG_LINES.slice(0, idxRef.current));
      if (idxRef.current >= LOG_LINES.length) {
        timeout = setTimeout(() => {
          idxRef.current = 0;
          setVisible([]);
          timeout = setTimeout(step, 500);
        }, 3200);
      } else {
        timeout = setTimeout(step, 650);
      }
    };

    timeout = setTimeout(step, 500);
    return () => {
      cancelled = true;
      clearTimeout(timeout);
    };
  }, []);

  return visible;
}

const PROJECTS = [
  {
    name: "CyberGuard",
    tag: "SIEM/SOAR",
    stack: "React · Vite",
    desc: "Interface demonstrativa que simula um painel SIEM/SOAR: visualização de eventos de segurança e fluxo de resposta a incidentes.",
    href: "https://github.com/kadunet0/cyberguard-siem-demo",
  },
  {
    name: "Password Strength Checker",
    tag: "SECURITY",
    stack: "Python",
    desc: "Ferramenta defensiva para avaliação de força de senhas: entropia, vazamentos conhecidos e hashing seguro com bcrypt (OWASP).",
    href: "https://github.com/kadunet0/password-strength-checker",
  },
  {
    name: "Brute-Force-Login",
    tag: "SECURITY",
    stack: "Python",
    desc: "Estudo de laboratório sobre vulnerabilidades de força bruta em autenticação — para entender o que o Blue Team precisa detectar.",
    href: "https://github.com/kadunet0/Brute-Force-Login",
  },
  {
    name: "API de Gerenciamento de Usuários",
    tag: "API",
    stack: "Python · FastAPI · AWS",
    desc: "API RESTful para gerenciamento de usuários com deploy em nuvem (AWS). Autenticação, versionamento e organização em Linux.",
    href: "https://github.com/kadunet0/fastapi-aws-users-api",
  },
];

const STACK_BARS = [
  { name: "Python", pct: 85 },
  { name: "Segurança da informação", pct: 80 },
  { name: "Redes de computadores", pct: 80 },
  { name: "Windows & Linux", pct: 80 },
  { name: "SQL · Bancos de dados", pct: 70 },
  { name: "FastAPI", pct: 70 },
  { name: "JavaScript", pct: 65 },
  { name: "React", pct: 60 },
  { name: "Docker", pct: 55 },
  { name: "SIEM / SOAR", pct: 40 },
];

const ICONS = [
  ["Python", "python-original"],
  ["JavaScript", "javascript-original"],
  ["React", "react-original"],
  ["FastAPI", "fastapi-original"],
  ["Docker", "docker-original"],
  ["Git", "git-original"],
  ["MySQL", "mysql-original"],
  ["AWS", "amazonwebservices-original-wordmark"],
  ["Linux", "linux-original"],
  ["Windows", "windows8-original"],
];

const TIMELINE = [
  {
    when: "03/2026 — 12/2027",
    title: "Pós-graduação em Cibersegurança",
    where: "CESAR School, Recife",
    desc: "Especialização com foco em Blue Team e operações de SOC: SIEM/SOAR, análise de logs, hardening e resposta a incidentes.",
  },
  {
    when: "2024 — atual",
    title: "Apoio Administrativo",
    where: "Secretaria de Desenvolvimento Profissional e Empreendedorismo",
    desc: "Scripts em Python para automação de planilhas, reduzindo retrabalho manual, além de organização e tratamento de dados.",
  },
  {
    when: "2024",
    title: "Estagiário de Sistemas de Informação",
    where: "Secretaria de Desenvolvimento Profissional e Empreendedorismo",
    desc: "Apoio na definição de parâmetros de sistemas internos, análise de processos e identificação de falhas.",
  },
  {
    when: "03/2022 — 12/2025",
    title: "Bacharelado em Sistemas de Informação",
    where: "UNINASSAU, Recife",
    desc: "Formação com base em desenvolvimento, redes e fundamentos de segurança da informação.",
  },
];

const CERTS = [
  ["AI-900 — Fundamentos de IA no Azure", "Fundação Bradesco · abr/2026"],
  ["DevOps: Introdução ao Docker", "CESAR School · jul/2026"],
  ["Segurança em Tecnologia da Informação", "Fundação Bradesco · mar/2026"],
  ["Administrando Banco de Dados", "Fundação Bradesco · mar/2026"],
  ["Implementando Banco de Dados", "Fundação Bradesco · mar/2026"],
  ["Projetos de Sistemas de TI", "Fundação Bradesco · mar/2026"],
  ["Administração de Serviços na Nuvem de Governo", "Enap · abr/2024"],
  ["Python Essentials 1", "Cisco · ago/2024"],
  ["Learning with Python", "Enap · ago/2024"],
  ["Automação de Processos através de RPA", "Enap · ago/2024"],
];

const NAV = [
  ["SOBRE", "about"],
  ["PROJETOS", "projects"],
  ["SEGURANÇA", "blueteam"],
  ["STACK", "stack"],
  ["CURRÍCULO", "timeline"],
  ["CONTATO", "contact"],
];

const ABOUT_TAGS = ["Python", "FastAPI", "React", "CyberSec", "SIEM", "Docker", "Linux", "AWS"];

function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, [ids]);
  return active;
}

function useScrollProgress() {
  const [pct, setPct] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      setPct(h > 0 ? (window.scrollY / h) * 100 : 0);
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return { pct, scrolled };
}

function Particles() {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let raf;
    let dots = [];

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      dots = Array.from({ length: 48 }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.8 + 0.4,
        vx: (Math.random() - 0.5) * 0.25,
        vy: (Math.random() - 0.5) * 0.25,
        a: Math.random() * 0.5 + 0.15,
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const d of dots) {
        d.x += d.vx;
        d.y += d.vy;
        if (d.x < 0 || d.x > canvas.width) d.vx *= -1;
        if (d.y < 0 || d.y > canvas.height) d.vy *= -1;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(192,38,255,${d.a})`;
        ctx.fill();
      }
      raf = requestAnimationFrame(draw);
    };

    resize();
    draw();
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={ref} className="particles" aria-hidden="true" />;
}

export default function Portfolio() {
  const log = useTypedLog();
  const active = useActiveSection(["hero", ...NAV.map((n) => n[1])]);
  const { pct, scrolled } = useScrollProgress();
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState("dark");

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const scrollTo = (id) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="page">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Anton&family=JetBrains+Mono:wght@400;500;600;700&display=swap');

        :root {
          --cream: #f4ecff;
          --ink: #0c0614;
          --lime: #c026ff;
          --coral: #e879f9;
          --neon-rgb: 192, 38, 255;
          --violet-rgb: 124, 58, 237;
          --panel: #100818;
          --line: rgba(232, 200, 255, 0.16);
          --bg: #09060f;
          --bg-rgb: 9, 6, 15;
          --text: #f2eaff;
        }
        [data-theme="light"] {
          --bg: var(--cream);
          --bg-rgb: 244, 236, 255;
          --text: var(--ink);
          --line: rgba(12, 6, 20, 0.14);
          --panel: #1a1028;
        }

        * { box-sizing: border-box; margin: 0; padding: 0; }
        html { scroll-behavior: smooth; }
        .page {
          background: var(--bg);
          color: var(--text);
          font-family: 'JetBrains Mono', monospace;
          min-height: 100vh;
          overflow-x: hidden;
          font-size: 16px;
          position: relative;
        }
        h1, h2, h3 {
          font-family: 'Anton', sans-serif;
          text-transform: uppercase;
          letter-spacing: -0.5px;
          line-height: 0.97;
          font-weight: 400;
        }
        ::selection { background: var(--lime); color: #fff; }
        #projects ::selection, #stack ::selection, #contact ::selection {
          background: var(--ink); color: var(--coral);
        }

        .scroll-progress {
          position: fixed; top: 0; left: 0; height: 3px; width: 0%;
          background: var(--lime);
          box-shadow: 0 0 10px rgba(var(--neon-rgb),.75), 0 0 20px rgba(var(--neon-rgb),.35);
          z-index: 1001;
        }
        .particles {
          position: fixed; inset: 0; width: 100%; height: 100%;
          pointer-events: none; z-index: 1;
        }
        .page > *:not(.particles):not(.scroll-progress) { position: relative; z-index: 2; }

        nav.topnav {
          display: flex; align-items: center; justify-content: space-between; gap: 18px;
          padding: 18px 40px; position: sticky; top: 0; z-index: 50;
          background: rgba(var(--bg-rgb), .55);
          backdrop-filter: blur(4px);
          border-bottom: 1px solid transparent;
          transition: background .3s, backdrop-filter .3s, border-color .3s, box-shadow .3s;
        }
        nav.topnav.scrolled {
          background: rgba(var(--bg-rgb), .92);
          backdrop-filter: blur(12px);
          border-bottom-color: var(--line);
          box-shadow: 0 8px 24px rgba(16,16,16,.06);
        }
        .brand {
          font-family: 'Anton', sans-serif;
          font-size: 18px;
          letter-spacing: -0.5px;
          background: var(--lime);
          color: #fff;
          padding: 6px 12px;
          text-decoration: none;
          white-space: nowrap;
          cursor: pointer;
          border: none;
          box-shadow: 0 0 16px rgba(var(--neon-rgb),.45);
        }
        .navlinks {
          display: flex; align-items: center; gap: 28px;
          font-size: 12px; letter-spacing: 1.5px; font-weight: 700;
        }
        .navlinks button {
          background: none; border: none; color: var(--text);
          font-family: inherit; font-size: inherit; letter-spacing: inherit;
          font-weight: inherit; cursor: pointer; opacity: .55; padding: 0;
        }
        .navlinks button:hover, .navlinks button.active { opacity: 1; }
        .nav-controls { display: flex; align-items: center; gap: 10px; }
        .icon-btn {
          display: inline-flex; align-items: center; justify-content: center;
          min-width: 34px; height: 34px; padding: 0 10px;
          background: transparent; border: 1.5px solid var(--text);
          border-radius: 20px; color: var(--text);
          font-family: 'JetBrains Mono', monospace; font-size: 11px; font-weight: 700;
          cursor: pointer; transition: background .15s, color .15s, transform .12s;
        }
        .icon-btn:hover { background: var(--text); color: var(--bg); transform: translateY(-1px); }
        .status-badge {
          display: flex; align-items: center; gap: 7px;
          font-size: 11px; letter-spacing: 1px;
          border: 1.5px solid var(--text); border-radius: 20px;
          padding: 6px 14px; white-space: nowrap;
        }
        .status-badge .dot {
          width: 7px; height: 7px; border-radius: 50%;
          background: var(--lime); box-shadow: 0 0 8px var(--lime);
          animation: pulse 2s ease infinite;
        }
        @keyframes pulse {
          0%, 100% { box-shadow: 0 0 8px var(--lime); }
          50% { box-shadow: 0 0 14px var(--lime), 0 0 28px rgba(var(--neon-rgb),.5); }
        }
        .nav-toggle {
          display: none; flex-direction: column; justify-content: center; gap: 5px;
          width: 34px; height: 34px; background: transparent; border: none; cursor: pointer;
        }
        .nav-toggle span {
          display: block; width: 100%; height: 2px; background: var(--text); border-radius: 2px;
        }
        .mobile-menu {
          display: none; flex-direction: column; gap: 8px;
          padding: 8px 20px 20px; border-top: 1px solid var(--line);
          background: rgba(var(--bg-rgb), .96);
        }
        .mobile-menu button {
          background: none; border: none; color: var(--text);
          font-family: inherit; font-size: 13px; letter-spacing: 1.5px;
          font-weight: 700; text-align: left; padding: 12px 0; cursor: pointer; opacity: .7;
        }
        @media (max-width: 900px) {
          nav.topnav { padding: 16px 20px; flex-wrap: wrap; }
          .nav-toggle { display: flex; }
          .navlinks, .nav-controls .status-badge { display: none; }
          .mobile-menu.open { display: flex; width: 100%; }
        }

        .hero {
          display: grid; grid-template-columns: 1.15fr .85fr; gap: 50px;
          padding: 70px 40px 60px; align-items: center;
          max-width: 1180px; margin: 0 auto; position: relative;
        }
        .hero::before {
          content: ''; position: absolute; inset: -40px; z-index: -1;
          background:
            radial-gradient(circle at 18% 28%, rgba(var(--neon-rgb),.28), transparent 52%),
            radial-gradient(circle at 82% 74%, rgba(var(--violet-rgb),.22), transparent 55%),
            radial-gradient(circle at 55% 50%, rgba(232,121,249,.12), transparent 60%);
          filter: blur(50px);
          animation: heroDrift 26s ease-in-out infinite alternate;
          pointer-events: none;
        }
        @keyframes heroDrift {
          0% { transform: translate(0,0) scale(1); }
          50% { transform: translate(-4%,5%) scale(1.12); }
          100% { transform: translate(4%,-3%) scale(1); }
        }
        @media (max-width: 900px) {
          .hero { grid-template-columns: 1fr; padding: 48px 20px 40px; }
        }
        .eyebrow {
          font-size: 12px; letter-spacing: 2.5px; opacity: .55; margin-bottom: 16px;
        }
        .hero h1 { font-size: clamp(40px, 6vw, 72px); }
        .hero h1 .hl {
          color: var(--lime);
          text-shadow: 0 0 18px rgba(var(--neon-rgb),.55), 0 0 40px rgba(var(--neon-rgb),.25);
        }
        .hero .lead {
          font-size: 15.5px; line-height: 1.75; opacity: .75;
          max-width: 460px; margin-top: 22px;
        }
        .hero-cta { display: flex; gap: 14px; margin-top: 32px; flex-wrap: wrap; }
        .btn {
          font-size: 12px; letter-spacing: 1px; font-weight: 700;
          padding: 14px 22px; text-decoration: none;
          border: 1.5px solid var(--text); display: inline-flex; align-items: center; gap: 8px;
          cursor: pointer; font-family: inherit; color: inherit; background: transparent;
          transition: transform .15s ease, background .15s, color .15s;
        }
        .btn.fill {
          background: var(--lime); color: #fff; border-color: var(--lime);
          box-shadow: 0 0 18px rgba(var(--neon-rgb),.35);
        }
        .btn.fill:hover {
          transform: translateY(-2px);
          box-shadow: 0 0 28px rgba(var(--neon-rgb),.55);
        }
        .btn.ghost:hover { background: var(--text); color: var(--bg); }

        .hero-visual {
          position: relative; min-height: 360px;
          display: flex; align-items: center; justify-content: center;
        }
        .hero-shapes { position: absolute; inset: 0; pointer-events: none; }
        .shape { position: absolute; }
        .shape-circle-lg {
          width: 220px; height: 220px; border-radius: 50%;
          background: var(--lime); top: 8%; right: 12%; opacity: .9;
          box-shadow: 0 0 60px rgba(var(--neon-rgb),.45);
        }
        .shape-blob {
          width: 170px; height: 150px; border-radius: 42% 58% 55% 45% / 48% 42% 58% 52%;
          background: var(--coral); bottom: 12%; left: 8%; opacity: .8;
          box-shadow: 0 0 48px rgba(232,121,249,.35);
        }
        .shape-ring {
          width: 140px; height: 140px; border-radius: 50%;
          border: 3px solid rgba(var(--neon-rgb),.5);
          top: 42%; left: 4%;
          box-shadow: 0 0 24px rgba(var(--neon-rgb),.25);
        }
        .avatar-wrap {
          position: relative; z-index: 2;
          width: min(280px, 70vw); aspect-ratio: 1;
          border-radius: 18px; overflow: hidden;
          border: 2px solid rgba(var(--neon-rgb),.55);
          box-shadow: 12px 12px 0 var(--lime), 0 0 32px rgba(var(--neon-rgb),.35);
          background: var(--panel);
        }
        .avatar-wrap img { width: 100%; height: 100%; object-fit: cover; display: block; }
        .console-mini {
          position: absolute; bottom: -8px; left: -10px; right: -10px; z-index: 3;
          background: var(--panel); color: var(--cream);
          border: 1.5px solid rgba(var(--neon-rgb),.45);
          border-radius: 10px; padding: 10px 12px;
          font-size: 10.5px; max-height: 120px; overflow: hidden;
          box-shadow: 0 12px 28px rgba(0,0,0,.45), 0 0 20px rgba(var(--neon-rgb),.2);
        }
        .console-line { opacity: .8; margin-bottom: 4px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .console-line b { color: var(--lime); font-weight: 700; margin-right: 6px; }
        .cursor {
          display: inline-block; width: 6px; height: 12px; background: var(--lime);
          animation: blink 1s steps(1) infinite; vertical-align: middle;
        }
        @keyframes blink { 50% { opacity: 0; } }

        section.block { padding: 90px 40px; border-bottom: 1px solid var(--line); }
        @media (max-width: 900px) { section.block { padding: 64px 20px; } }
        .section-inner { max-width: 1180px; margin: 0 auto; }
        .eyebrow-row {
          display: flex; justify-content: space-between; align-items: baseline;
          margin-bottom: 14px; font-size: 11px; letter-spacing: 2px; opacity: .55;
        }
        section.block h2 {
          font-size: clamp(30px, 5vw, 54px); max-width: 760px; margin-bottom: 20px;
        }
        section.block .desc {
          font-size: 14.5px; line-height: 1.8; opacity: .7; max-width: 600px; margin-bottom: 50px;
        }

        #about h2,
        #about .about-text,
        #about .about-text p {
          font-style: normal;
          transform: none;
          font-synthesis: none;
        }
        #about h2 {
          letter-spacing: 0.02em;
          line-height: 1.05;
        }
        .about-grid {
          display: grid; grid-template-columns: 1.3fr .9fr; gap: 60px; align-items: start;
        }
        @media (max-width: 900px) { .about-grid { grid-template-columns: 1fr; gap: 36px; } }
        .about-text {
          text-align: justify;
          line-height: 1.6;
        }
        .about-text p {
          font-size: 15.5px;
          line-height: 1.6;
          opacity: .8;
          margin-bottom: 16px;
          max-width: 560px;
          text-align: justify;
          text-justify: inter-word;
          hyphens: auto;
        }
        .about-text strong { color: var(--coral); font-weight: 700; opacity: 1; }
        .about-tags { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 24px; }
        .about-tag {
          font-size: 11px; letter-spacing: .5px; font-weight: 700;
          border: 1.5px solid rgba(var(--neon-rgb),.55); padding: 7px 14px; border-radius: 20px;
          box-shadow: 0 0 12px rgba(var(--neon-rgb),.12);
        }
        .about-stats {
          display: grid; grid-template-columns: 1fr 1fr; gap: 2px;
          background: rgba(var(--neon-rgb),.35); border-radius: 10px; overflow: hidden;
          box-shadow: 0 0 28px rgba(var(--neon-rgb),.2);
        }
        .about-stat { background: var(--panel); color: var(--cream); padding: 22px; }
        .about-stat-k { font-size: 11px; opacity: .45; margin-bottom: 10px; }
        .about-stat-v {
          font-family: 'Anton', sans-serif; font-size: 32px; color: var(--lime); line-height: 1;
          text-shadow: 0 0 16px rgba(var(--neon-rgb),.45);
        }
        .about-stat-label { font-size: 10px; letter-spacing: 1px; opacity: .55; margin-top: 8px; }

        #projects { background: var(--lime); color: #fff; border-bottom: none; }
        #projects .eyebrow-row, #projects .desc { opacity: .85; }
        .proj-grid {
          display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 2px; background: var(--ink);
        }
        .proj-item {
          background: var(--lime); padding: 28px; display: flex; flex-direction: column; gap: 12px;
          transition: background .15s, color .15s, transform .12s, box-shadow .12s;
        }
        .proj-item:hover {
          background: var(--ink); color: var(--cream);
          transform: translateY(-2px);
          box-shadow: 0 18px 34px rgba(12,6,20,.45), 0 0 28px rgba(var(--neon-rgb),.35);
          z-index: 2;
        }
        .proj-top { display: flex; justify-content: space-between; align-items: flex-start; gap: 12px; }
        .proj-name { font-family: 'Anton', sans-serif; font-size: 26px; letter-spacing: -0.5px; }
        .proj-tag {
          font-size: 10px; letter-spacing: 1px; font-weight: 700;
          background: var(--ink); color: var(--coral); padding: 4px 10px; border-radius: 4px;
          white-space: nowrap;
        }
        .proj-item:hover .proj-tag { background: var(--lime); color: #fff; }
        .proj-stack { font-size: 12px; opacity: .65; }
        .proj-desc { font-size: 13.5px; line-height: 1.7; opacity: .8; flex: 1; }
        .proj-link {
          display: inline-flex; align-items: center; gap: 6px;
          font-size: 12px; font-weight: 700; letter-spacing: .5px;
          color: inherit; text-decoration: none; margin-top: 8px;
        }
        .proj-link:hover { text-decoration: underline; }

        .bt-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
        @media (max-width: 780px) { .bt-grid { grid-template-columns: 1fr; } }
        .bt-card {
          border: 1.5px solid rgba(var(--neon-rgb),.28); padding: 24px; border-radius: 4px;
          background: rgba(192,38,255,.04);
          box-shadow: inset 0 0 24px rgba(var(--neon-rgb),.04);
        }
        .bt-card.wide { grid-column: 1 / -1; }
        .bt-card h3 {
          font-family: 'JetBrains Mono', monospace; font-size: 12px; letter-spacing: 1.5px;
          text-transform: uppercase; margin-bottom: 16px; display: flex; align-items: center; gap: 8px;
          opacity: .7; line-height: 1.4;
        }
        .chip-row { display: flex; flex-wrap: wrap; gap: 8px; }
        .chip {
          font-size: 12px; padding: 7px 14px; border: 1.5px solid rgba(var(--neon-rgb),.45);
          border-radius: 20px; font-weight: 700;
          box-shadow: 0 0 10px rgba(var(--neon-rgb),.1);
        }
        .bt-card p { font-size: 14px; line-height: 1.75; opacity: .75; }
        .bt-card strong { color: var(--coral); }

        #stack { background: var(--lime); color: #fff; border-bottom: none; }
        #stack .eyebrow-row, #stack .desc { opacity: .85; }
        .stack-grid { display: grid; grid-template-columns: 1.1fr .9fr; gap: 48px; }
        @media (max-width: 900px) { .stack-grid { grid-template-columns: 1fr; } }
        .bar-row { margin-bottom: 18px; }
        .bar-label {
          display: flex; justify-content: space-between; font-size: 12px; font-weight: 700;
          margin-bottom: 8px; letter-spacing: .3px;
        }
        .bar-track { height: 8px; background: rgba(12,6,20,.22); overflow: hidden; }
        .bar-fill {
          height: 100%; background: var(--ink);
          box-shadow: 0 0 10px rgba(12,6,20,.35);
        }
        .icon-grid {
          display: grid; grid-template-columns: repeat(5, 1fr); gap: 12px;
        }
        @media (max-width: 500px) { .icon-grid { grid-template-columns: repeat(3, 1fr); } }
        .icon-card {
          background: rgba(12,6,20,.14); padding: 16px 8px;
          display: flex; flex-direction: column; align-items: center; gap: 8px;
          transition: transform .12s, background .12s, box-shadow .12s;
        }
        .icon-card:hover {
          transform: translateY(-3px); background: rgba(12,6,20,.22);
          box-shadow: 0 0 18px rgba(var(--neon-rgb),.25);
        }
        .icon-card img { height: 34px; width: auto; }
        .icon-card span { font-size: 10px; font-weight: 700; text-align: center; }

        .timeline { position: relative; padding-left: 28px; max-width: 720px; }
        .timeline::before {
          content: ""; position: absolute; left: 5px; top: 6px; bottom: 6px;
          width: 2px; background: var(--lime);
          box-shadow: 0 0 12px rgba(var(--neon-rgb),.55);
        }
        .tl-item { position: relative; padding-bottom: 36px; }
        .tl-item:last-child { padding-bottom: 0; }
        .tl-dot {
          position: absolute; left: -28px; top: 4px;
          width: 12px; height: 12px; border-radius: 50%;
          background: var(--bg); border: 2px solid var(--lime);
          box-shadow: 0 0 12px rgba(var(--neon-rgb),.55);
        }
        .tl-when { font-size: 11.5px; color: var(--coral); letter-spacing: 1px; margin-bottom: 6px; font-weight: 700; }
        .tl-title { font-size: clamp(22px, 3vw, 30px); margin-bottom: 6px; }
        .tl-where { font-size: 13px; opacity: .6; margin-bottom: 8px; }
        .tl-desc { font-size: 13.5px; line-height: 1.75; opacity: .7; }
        .cert-grid {
          margin-top: 48px; display: grid; grid-template-columns: 1fr 1fr; gap: 0 32px;
          max-width: 900px;
        }
        @media (max-width: 700px) { .cert-grid { grid-template-columns: 1fr; } }
        .cert-item {
          display: flex; justify-content: space-between; gap: 12px;
          padding: 12px 0; border-bottom: 1px dashed var(--line); font-size: 13px;
        }
        .cert-item span:last-child { opacity: .45; font-size: 11px; white-space: nowrap; }
        .cv-note { margin-top: 28px; font-size: 13px; opacity: .65; }
        .cv-note a {
          color: var(--coral); font-weight: 700;
          text-shadow: 0 0 12px rgba(232,121,249,.35);
        }

        #contact { background: var(--lime); color: #fff; border-bottom: none; }
        #contact .eyebrow-row, #contact .desc { opacity: .85; }
        .contact-grid { display: grid; grid-template-columns: 1fr 1.1fr; gap: 48px; }
        @media (max-width: 900px) { .contact-grid { grid-template-columns: 1fr; } }
        .contact-links a {
          display: flex; align-items: center; gap: 10px;
          margin-top: 14px; font-size: 13.5px; text-decoration: none; color: inherit; opacity: .8;
        }
        .contact-links a:hover { opacity: 1; text-decoration: underline; }
        .contact-form { display: flex; flex-direction: column; gap: 16px; }
        .field label {
          font-size: 11px; letter-spacing: 1px; opacity: .6; display: block; margin-bottom: 6px;
        }
        .field input, .field textarea {
          width: 100%; background: transparent; border: none;
          border-bottom: 1.5px solid rgba(255,255,255,.55); padding: 10px 0;
          font-family: 'JetBrains Mono', monospace; font-size: 14px; color: #fff;
        }
        .field input:focus, .field textarea:focus { outline: none; border-bottom-color: #fff; }
        .field textarea { resize: vertical; min-height: 90px; }
        .loc { margin-top: 22px; display: flex; align-items: center; gap: 8px; font-size: 13px; opacity: .7; }

        #contact .btn.fill {
          background: var(--ink); color: var(--coral); border-color: var(--ink);
          box-shadow: 0 0 18px rgba(12,6,20,.35);
        }
        #contact .btn.fill:hover {
          box-shadow: 0 0 28px rgba(12,6,20,.5);
        }

        footer.site-footer {
          padding: 28px 40px; display: flex; justify-content: space-between;
          align-items: center; flex-wrap: wrap; gap: 12px;
          font-size: 11.5px; opacity: .55; border-top: 1px solid var(--line);
        }
        @media (max-width: 900px) { footer.site-footer { padding: 24px 20px; } }
      `}</style>

      <div className="scroll-progress" style={{ width: `${pct}%` }} />
      <Particles />

      <nav className={`topnav${scrolled ? " scrolled" : ""}`}>
        <button className="brand" onClick={() => scrollTo("hero")}>C.NETO</button>
        <button
          className="nav-toggle"
          aria-label="Abrir menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span /><span /><span />
        </button>
        <div className="navlinks">
          {NAV.map(([label, id]) => (
            <button
              key={id}
              className={active === id ? "active" : ""}
              onClick={() => scrollTo(id)}
            >
              {label}
            </button>
          ))}
        </div>
        <div className="nav-controls">
          <button
            className="icon-btn"
            type="button"
            aria-label="Alternar tema"
            onClick={() => setTheme((t) => (t === "dark" ? "light" : "dark"))}
          >
            {theme === "dark" ? <Sun size={14} /> : <Moon size={14} />}
          </button>
          <div className="status-badge">
            <span className="dot" />
            OPEN TO WORK
          </div>
        </div>
        <div className={`mobile-menu${menuOpen ? " open" : ""}`}>
          {NAV.map(([label, id]) => (
            <button key={id} onClick={() => scrollTo(id)}>{label}</button>
          ))}
        </div>
      </nav>

      <section className="hero" id="hero">
        <div>
          <div className="eyebrow">SISTEMAS DE INFORMAÇÃO • CIBERSEGURANÇA • BLUE TEAM</div>
          <h1>
            ANALISTA DE<br />SEGURANÇA<br />
            <span className="hl">&amp; SOC</span>
          </h1>
          <p className="lead">
            Ferramentas de segurança, APIs e monitoramento — construídas entre faculdade,
            pós-graduação e curiosidade com o mundo do cyber.
          </p>
          <div className="hero-cta">
            <button className="btn fill" onClick={() => scrollTo("projects")}>
              VER PROJETOS <ChevronRight size={14} />
            </button>
            <a className="btn ghost" href="./Curriculo_Carlos_Neto.pdf" download>
              &gt;_ ABRIR CURRÍCULO
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-shapes" aria-hidden="true">
            <div className="shape shape-circle-lg" />
            <div className="shape shape-blob" />
            <div className="shape shape-ring" />
          </div>
          <div className="avatar-wrap">
            <img src={AVATAR} alt="Carlos Neto" />
          </div>
          <div className="console-mini">
            {log.slice(-3).map((l, i) => (
              <div className="console-line" key={i}>
                <b>[{l.tag}]</b>
                {l.text}
              </div>
            ))}
            <span className="cursor" />
          </div>
        </div>
      </section>

      <section className="block" id="about">
        <div className="section-inner">
          <div className="eyebrow-row">
            <span>/* um pouco sobre mim */</span>
          </div>
          <h2>Quem está por trás do código.</h2>
          <div className="about-grid">
            <div className="about-text" style={{ textAlign: "justify", lineHeight: "1.6" }}>
              <p>
                Sou <strong>Carlos</strong>, bacharel em Sistemas de Informação pela UNINASSAU e
                atualmente em pós-graduação em Cibersegurança na <strong>CESAR School</strong>, com
                foco em Blue Team e operações de SOC.
              </p>
              <p>
                Tenho experiência analisando processos e sistemas — identificando falhas e
                propondo melhorias — e aplico isso nos meus projetos de segurança: avaliação de
                senhas (OWASP) e simulações de vulnerabilidades de autenticação.
              </p>
              <p>
                Familiaridade acadêmica com <strong>SIEM/SOAR</strong>, análise de logs e
                fundamentos de redes Windows/Linux. Perfil analítico, organizado e colaborativo,
                com inglês avançado.
              </p>
              <div className="about-tags">
                {ABOUT_TAGS.map((t) => (
                  <span className="about-tag" key={t}>{t}</span>
                ))}
              </div>
            </div>
            <div className="about-stats">
              <div className="about-stat">
                <div className="about-stat-k">projects_built</div>
                <div className="about-stat-v">4</div>
                <div className="about-stat-label">PROJETOS DE SEGURANÇA</div>
              </div>
              <div className="about-stat">
                <div className="about-stat-k">certs_done</div>
                <div className="about-stat-v">10</div>
                <div className="about-stat-label">CURSOS & CERTIFICAÇÕES</div>
              </div>
              <div className="about-stat">
                <div className="about-stat-k">years_in_ti</div>
                <div className="about-stat-v">2+</div>
                <div className="about-stat-label">ANOS DE EXPERIÊNCIA</div>
              </div>
              <div className="about-stat">
                <div className="about-stat-k">learning_drive</div>
                <div className="about-stat-v">∞</div>
                <div className="about-stat-label">VONTADE DE APRENDER</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="block" id="projects">
        <div className="section-inner">
          <div className="eyebrow-row">
            <span>/* projetos que construí */</span>
            <span>4 no total</span>
          </div>
          <h2>Onde segurança, dados e código se encontram.</h2>
          <p className="desc">
            Cada projeto nasceu de uma pergunta sobre como um sistema pode falhar — e como
            proteger ou automatizar em torno disso.
          </p>
          <div className="proj-grid">
            {PROJECTS.map((p) => (
              <article className="proj-item" key={p.name}>
                <div className="proj-top">
                  <div className="proj-name">{p.name}</div>
                  <span className="proj-tag">{p.tag}</span>
                </div>
                <div className="proj-stack">{p.stack}</div>
                <p className="proj-desc">{p.desc}</p>
                <a className="proj-link" href={p.href} target="_blank" rel="noopener noreferrer">
                  Ver no GitHub <ExternalLink size={12} />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="block" id="blueteam">
        <div className="section-inner">
          <div className="eyebrow-row">
            <span>/* segurança e monitoramento */</span>
            <span>blue team · soc</span>
          </div>
          <h2>Quando o incidente acontece, entra o Blue Team.</h2>
          <p className="desc">
            Interesse consolidado em defesa: entender o ataque para construir a detecção certa —
            hardening, análise de credenciais e monitoramento de eventos.
          </p>
          <div className="bt-grid">
            <div className="bt-card">
              <h3><ShieldCheck size={14} /> Fundamentos de segurança</h3>
              <div className="chip-row">
                <span className="chip">OWASP</span>
                <span className="chip">Hashing (bcrypt)</span>
                <span className="chip">Análise de credenciais</span>
                <span className="chip">Vulnerabilidades de auth</span>
              </div>
            </div>
            <div className="bt-card">
              <h3><ShieldCheck size={14} /> Monitoramento & infra</h3>
              <div className="chip-row">
                <span className="chip">SIEM / SOAR</span>
                <span className="chip">IDS / IPS</span>
                <span className="chip">Firewall</span>
                <span className="chip">Redes</span>
                <span className="chip">Windows & Linux</span>
              </div>
            </div>
            <div className="bt-card wide">
              <h3><TerminalSquare size={14} /> Projetos de segurança</h3>
              <p>
                <strong>Password Strength Checker</strong>, <strong>Brute-Force-Login</strong> e{" "}
                <strong>CyberGuard</strong> nasceram desse interesse — ferramentas próprias para
                praticar o que estuda em segurança e monitoramento.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="block" id="stack">
        <div className="section-inner">
          <div className="eyebrow-row">
            <span>/* stack que uso */</span>
            <span>linguagens, ferramentas e infra</span>
          </div>
          <h2>As tecnologias por trás dos meus projetos.</h2>
          <p className="desc">Nível de domínio autoavaliado — não é cobertura de uso nem certificação.</p>
          <div className="stack-grid">
            <div>
              {STACK_BARS.map((s) => (
                <div className="bar-row" key={s.name}>
                  <div className="bar-label">
                    <span>▸ {s.name}</span>
                    <span>{s.pct}%</span>
                  </div>
                  <div className="bar-track">
                    <div className="bar-fill" style={{ width: `${s.pct}%` }} />
                  </div>
                </div>
              ))}
            </div>
            <div className="icon-grid">
              {ICONS.map(([label, slug]) => (
                <div className="icon-card" key={label}>
                  <img
                    src={`https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${slug.split("-")[0]}/${slug}.svg`}
                    alt={label}
                    loading="lazy"
                  />
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="block" id="timeline">
        <div className="section-inner">
          <div className="eyebrow-row">
            <span>/* trajetória */</span>
            <span>SI · CESAR</span>
          </div>
          <h2>Minha jornada até aqui.</h2>
          <div className="timeline">
            {TIMELINE.map((t) => (
              <div className="tl-item" key={t.title}>
                <span className="tl-dot" />
                <div className="tl-when">{t.when}</div>
                <h3 className="tl-title">{t.title}</h3>
                <div className="tl-where">{t.where}</div>
                <div className="tl-desc">{t.desc}</div>
              </div>
            ))}
          </div>
          <div className="cert-grid">
            {CERTS.map(([name, meta]) => (
              <div className="cert-item" key={name}>
                <span>{name}</span>
                <span>{meta}</span>
              </div>
            ))}
          </div>
          <p className="cv-note">
            Quer o currículo completo?{" "}
            <a href="./Curriculo_Carlos_Neto.pdf" download>baixar em PDF ↗</a>
          </p>
        </div>
      </section>

      <section className="block" id="contact">
        <div className="section-inner">
          <div className="eyebrow-row">
            <span>/* contato */</span>
            <span>fale comigo</span>
          </div>
          <h2>Vamos trabalhar juntos?</h2>
          <p className="desc">
            Tem uma vaga, projeto ou quer bater um papo sobre segurança e sistemas? Me chama —
            respondo o mais breve possível.
          </p>
          <div className="contact-grid">
            <div className="contact-links">
              <a href="mailto:carlosmelocabral2003@gmail.com">
                <Mail size={16} /> carlosmelocabral2003@gmail.com
              </a>
              <a href="tel:+5581996335060">
                <Phone size={16} /> (81) 99633-5060
              </a>
              <a href="https://github.com/kadunet0" target="_blank" rel="noopener noreferrer">
                <Github size={16} /> github.com/kadunet0
              </a>
              <a href="https://www.linkedin.com/in/carlos-neto-94ab291b3/" target="_blank" rel="noopener noreferrer">
                <Linkedin size={16} /> linkedin.com/in/carlos-neto-94ab291b3
              </a>
              <div className="loc"><MapPin size={14} /> Recife, PE</div>
            </div>
            <form
              className="contact-form"
              onSubmit={(e) => {
                e.preventDefault();
                const fd = new FormData(e.currentTarget);
                const subject = encodeURIComponent(String(fd.get("assunto") || "Contato portfólio"));
                const body = encodeURIComponent(
                  `Nome: ${fd.get("nome")}\nEmail: ${fd.get("email")}\n\n${fd.get("mensagem")}`
                );
                window.location.href = `mailto:carlosmelocabral2003@gmail.com?subject=${subject}&body=${body}`;
              }}
            >
              <div className="field">
                <label htmlFor="nome">nome</label>
                <input id="nome" name="nome" required />
              </div>
              <div className="field">
                <label htmlFor="email">email</label>
                <input id="email" name="email" type="email" required />
              </div>
              <div className="field">
                <label htmlFor="assunto">assunto</label>
                <input id="assunto" name="assunto" />
              </div>
              <div className="field">
                <label htmlFor="mensagem">mensagem</label>
                <textarea id="mensagem" name="mensagem" required />
              </div>
              <button className="btn fill" type="submit" style={{ alignSelf: "flex-start" }}>
                ENVIAR MENSAGEM <ChevronRight size={14} />
              </button>
            </form>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <span>CARLOS NETO % SISTEMAS DE INFORMAÇÃO &amp; CIBERSEGURANÇA</span>
        <span>&gt;_ construído com curiosidade.</span>
      </footer>
    </div>
  );
}
