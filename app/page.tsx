// app/page.tsx
"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Github,
  Linkedin,
  Mail,
  ArrowRight,
  Download,
  Code,
  Palette,
  Zap,
  ExternalLink,
  ChevronRight,
} from "lucide-react";
import ThemeToggle from "./components/ThemeToggle";
import FadeInSection from "./components/FadeInSection";
import CustomCursor from "./components/CustomCursor";

export default function Home() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <>
      {/* Floating gradient orbs that follow mouse */}
      <div
        className="gradient-orb"
        style={{
          transform: `translate(${mousePosition.x * 0.05}px, ${mousePosition.y * 0.05}px)`,
        }}
      />
      <div
        className="gradient-orb secondary"
        style={{
          transform: `translate(${mousePosition.x * -0.03}px, ${mousePosition.y * -0.03}px)`,
        }}
      />

      {/* Theme Toggle */}
      <div className="theme-toggle-wrapper">
        <ThemeToggle />
      </div>

      <div className="container">
        {/* Hero Section */}
        <FadeInSection direction="up">
          <section className="hero">
            <div className="hero-content">
              <div className="badge-container">
                <span className="badge">Available for work</span>
              </div>

              <h1 className="title">
                Building products,
                <span className="gradient-text"> not just interfaces</span>
              </h1>

              <p className="subtitle">
                I'm <span className="highlight">Joel Afe</span>, a full-stack
                developer building production SaaS for the Nigerian market —
                from solo idea to shipped, paying-customer product.
              </p>

              <div className="stats">
                <div className="stat">
                  <span className="stat-number">3+</span>
                  <span className="stat-label">Years Experience</span>
                </div>
                <div className="stat">
                  <span className="stat-number">15+</span>
                  <span className="stat-label">Projects</span>
                </div>
              </div>

              <div className="cta-buttons">
                <Link href="/projects" className="btn primary group">
                  View My Work
                  <ArrowRight
                    size={18}
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </Link>
                <Link href="/contact" className="btn secondary">
                  Let's Talk
                </Link>
                <a
                  href="/resume.pdf"
                  download
                  className="btn icon-only"
                  aria-label="Download Resume"
                >
                  <Download size={18} />
                </a>
              </div>

              <div className="social-links">
                <a
                  href="https://github.com/afejoelola"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-icon"
                  aria-label="GitHub"
                >
                  <Github size={20} />
                </a>
                <a
                  href="https://www.linkedin.com/in/afejoelola/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-icon"
                  aria-label="LinkedIn"
                >
                  <Linkedin size={20} />
                </a>
                <a
                  href="mailto:afejoelola@gmail.com"
                  className="social-icon"
                  aria-label="Email"
                >
                  <Mail size={20} />
                </a>
              </div>
            </div>

            <div className="hero-visual">
              <div className="profile-card">
                <div className="profile-image-wrapper">
                  <Image
                    src="/profile.jpg"
                    alt="Joel Afe"
                    width={400}
                    height={400}
                    className="profile-image"
                    priority
                  />
                  <div className="floating-badge top">
                    <Code size={14} />
                    <span>Frontend Dev</span>
                  </div>
                  <div className="floating-badge right">
                    <Zap size={14} />
                    <span>15+ Projects</span>
                  </div>
                  <div className="floating-badge bottom">
                    <Palette size={14} />
                    <span>UI/UX</span>
                  </div>
                </div>

                <div className="tech-stack">
                  {["React", "Next.js", "TypeScript", "Tailwind"].map(
                    (tech, i) => (
                      <span
                        key={tech}
                        className="tech-pill"
                        style={{ animationDelay: `${i * 0.1}s` }}
                      >
                        {tech}
                      </span>
                    ),
                  )}
                </div>
              </div>
            </div>
          </section>
        </FadeInSection>

        {/* Skills Section */}
        <FadeInSection direction="up" delay={200}>
          <section className="skills">
            <h2 className="section-title">
              <span className="gradient-text">Crafting code</span> with modern
              tools
            </h2>

            <div className="skills-showcase">
              {skills.map((skill, index) => (
                <div
                  key={skill.name}
                  className="skill-item"
                  style={{
                    animationDelay: `${index * 0.1}s`,
                    transform: `translateY(${Math.sin(index) * 10}px)`,
                  }}
                >
                  <div className="skill-icon-large">{skill.icon}</div>
                  <h3>{skill.name}</h3>
                  <div className="skill-progress">
                    <div
                      className="skill-progress-bar"
                      style={{
                        width: skill.level,
                        animationDelay: `${index * 0.2}s`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>
        </FadeInSection>

        {/* Featured Projects */}
        <FadeInSection direction="up" delay={400}>
          <section className="featured-projects">
            <div className="section-header">
              <h2 className="section-title">
                Selected <span className="gradient-text">works</span>
              </h2>
              <Link href="/projects" className="view-all-link">
                <span>View all projects</span>
                <ChevronRight size={16} />
              </Link>
            </div>

            <div className="projects-masonry">
              {featuredProjects.map((project, index) => (
                <div
                  key={project.title}
                  className={`project-card ${index === 0 ? "large" : ""}`}
                  onMouseEnter={() => setHoveredProject(index)}
                  onMouseLeave={() => setHoveredProject(null)}
                  style={
                    {
                      "--rotate": `${hoveredProject === index ? "2deg" : "0deg"}`,
                      "--scale": hoveredProject === index ? "1.02" : "1",
                    } as React.CSSProperties
                  }
                >
                  <div className="project-image-wrapper">
                    <Image
                      src={project.image}
                      alt={project.title}
                      width={index === 0 ? 800 : 400}
                      height={index === 0 ? 500 : 300}
                      className="project-image"
                    />
                    <div className="project-overlay">
                      <div className="project-links">
                        {project.demo && (
                          <a
                            href={project.demo}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <ExternalLink size={18} />
                            Live Demo
                          </a>
                        )}
                        {project.code && (
                          <a
                            href={project.code}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <Github size={18} />
                            Code
                          </a>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="project-content">
                    <div className="project-header">
                      <h3>{project.title}</h3>
                      <div className="project-year">{project.year}</div>
                    </div>
                    <p>{project.description}</p>
                    <div className="project-tech">
                      {project.tech.map((tech) => (
                        <span key={tech} className="tech-tag">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </FadeInSection>

        {/* Contact Section */}
        <FadeInSection direction="up" delay={600}>
          <section className="contact-cta">
            <div className="contact-card">
              <h2>Ready to create something amazing?</h2>
              <p>
                Whether you have a project in mind or just want to chat, I'm
                always open to new opportunities and collaborations.
              </p>
              <div className="contact-options">
                <Link href="/contact" className="btn primary large">
                  Start a conversation
                  <ArrowRight size={18} />
                </Link>
                <div className="contact-divider">
                  <span>or</span>
                </div>
                <a href="mailto:afejoelola@gmail.com" className="email-link">
                  afejoelola@gmail.com
                </a>
              </div>
              <div className="availability">
                <span className="availability-dot" />
                Available for freelance work
              </div>
            </div>
          </section>
        </FadeInSection>
      </div>

      <ScrollProgress />
    </>
  );
}

function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const updateProgress = () => {
      const scrollPx = document.documentElement.scrollTop;
      const winHeightPx =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;
      const scrolled = (scrollPx / winHeightPx) * 100;
      setProgress(scrolled);
    };

    window.addEventListener("scroll", updateProgress);
    return () => window.removeEventListener("scroll", updateProgress);
  }, []);

  return (
    <div className="scroll-progress">
      <div className="scroll-progress-bar" style={{ width: `${progress}%` }} />
    </div>
  );
}

// Data
const skills = [
  { name: "React", icon: "⚛️", level: "90%" },
  { name: "Next.js", icon: "▲", level: "85%" },
  { name: "TypeScript", icon: "📘", level: "80%" },
  { name: "Tailwind", icon: "🎨", level: "95%" },
  { name: "Node.js", icon: "🟢", level: "75%" },
  { name: "Auth Flows", icon: "🔐", level: "85%" },
  { name: "UI/UX", icon: "✨", level: "88%" },
  { name: "Git", icon: "🌿", level: "80%" },
];

const featuredProjects = [
  {
    title: "TenantBase",
    description:
      "Track rent, manage tenants, and get automatic reminders. Built for Nigerian independent landlords.",
    image: "/TenantBase.jpeg",
    tech: [
      "Next.js",
      "React",
      "Tailwind CSS, nodejs, express, postresql, supabase",
    ],
    year: "2026",
    demo: "https://tenantbase1.vercel.app",
    code: null,
  },
  {
    title: "Helix",
    description:
      "Post a job. HELIX matches you with a vetted specialist, manages the workflow, and guarantees delivery. Nigeria's managed freelance agency.",
    image: "/Helix.png",
    tech: ["Next.js", "React", "Tailwind CSS, railway, postgresql, supabase"],
    year: "2026",
    demo: "https://helix-beta.vercel.app",
    code: null,
  },
  {
    title: "Sivar",
    description:
      "A modern web application built with cutting-edge frontend technologies, delivering a seamless and polished user experience.",
    image: "/Sivarr.jpeg",
    tech: ["Next.js", "React", "Tailwind CSS"],
    year: "2024",
    demo: "https://sivarr.vercel.app",
    code: null,
  },
  {
    title: "BS Community",
    description:
      "A community platform connecting users with shared interests, featuring real-time interactions and a clean, intuitive interface.",
    image: "/BS Logo.jpeg",
    tech: ["React", "Next.js", "Tailwind CSS"],
    year: "2024",
    demo: "https://bs-community.vercel.app",
    code: null,
  },
  {
    title: "CheckMark",
    description:
      "Biometric and geolocation-based attendance system for Lead City University's Faculty of Engineering, with dedicated mobile and admin dashboards built on a dark teal and off-white palette.",
    image: "/CheckMark Logo.jpeg",
    tech: ["React", "Next.js", "Supabase Realtime", "WebAuthn"],
    year: "2024",
    demo: null,
    code: null,
  },
  {
    title: "Quiz App",
    description:
      "An interactive quiz application with a modern UI and smooth animations.",
    image: "/Quiz App.png",
    tech: ["React", "Tailwind CSS"],
    year: "2024",
    demo: "https://quiz-app-zeta-drab.vercel.app/",
    code: null,
  },
  {
    title: "Task flow",
    description:
      "A lightweight to-do list app for organizing daily tasks, with a clean, distraction-free interface.",
    image: "/Taskflow1.png",
    tech: ["React", "Next.js", "Tailwind CSS"],
    year: "2024",
    demo: "https://to-do-list-chi-five-95.vercel.app/",
    code: null,
  },
  {
    title: "Smart Chef",
    description:
      "A recipe and cooking assistant app that helps users find and follow recipes through a simple, guided UI.",
    image: "/SmartChef Logo true.png",
    tech: ["React", "Next.js", "Tailwind CSS"],
    year: "2024",
    demo: "https://smart-chef-bay.vercel.app/",
    code: null,
  },
  {
    title: "Portfolio 2024",
    description: "My portfolio from 2024.",
    image: "/X.jpeg",
    tech: ["React", "Tailwind CSS"],
    year: "2024",
    demo: "https://my-portfolio-zeta-neon-27.vercel.app",
    code: null,
  },
];
