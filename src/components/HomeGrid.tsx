/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  BarChart3,
  BrainCircuit,
  Briefcase,
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Code2,
  Copy,
  Cpu,
  Database,
  Download,
  ExternalLink,
  FileBadge2,
  Github,
  GraduationCap,
  Layers,
  Linkedin,
  Mail,
  Phone,
  Send,
  Sparkles,
  Target,
  Wrench,
  AlertCircle,
} from "lucide-react";
import { motion } from "motion/react";
import { jsPDF } from "jspdf";
import html2canvas from "html2canvas";
import {
  CERTIFICATIONS,
  EDUCATION_ENTRIES,
  EXPERIENCE_ENTRIES,
  FEATURED_PROJECTS,
  FOCUS_AREAS,
  LEADERSHIP_ENTRIES,
  PROFILE,
  SKILL_CATEGORIES,
} from "../data";
import { Project } from "../types";
import { ProjectModal } from "./ProjectModal";

interface HomeGridProps {
  onScrollToSection: (sectionId: string) => void;
}

interface ContactFormStatus {
  kind: "delivered" | "unconfigured" | "error";
  message: string;
  referenceId?: string;
  mailtoHref?: string;
}

export function HomeGrid({ onScrollToSection }: HomeGridProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [downloadedResume, setDownloadedResume] = useState(false);
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);
  const [avatarError, setAvatarError] = useState(false);
  const [brokenProjectImages, setBrokenProjectImages] = useState<Record<string, boolean>>({});
  const [expandedProjects, setExpandedProjects] = useState<Record<string, boolean>>({
    noperchxr: true,
    churnradar: false,
    "smart-eat-ai": false,
  });
  const [expandedResponsibilities, setExpandedResponsibilities] = useState<Record<string, boolean>>({
    "Arhitha Agrobot Pvt. Ltd.": true,
  });
  const [activeSkillFilter, setActiveSkillFilter] = useState<string>("all");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const toggleProjectImplementation = (id: string) => {
    setExpandedProjects((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleExperienceResponsibilities = (org: string) => {
    setExpandedResponsibilities((prev) => ({ ...prev, [org]: !prev[org] }));
  };

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSendingContact, setIsSendingContact] = useState(false);
  const [contactStatus, setContactStatus] = useState<ContactFormStatus | null>(null);

  const copyEmail = () => {
    navigator.clipboard.writeText(PROFILE.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2200);
  };

  const generateFallbackTextPdf = () => {
    const doc = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
    let y = 18;
    const lineGap = 5.2;
    const left = 16;
    const maxWidth = 178;

    const addHeading = (text: string) => {
      y += 4;
      doc.setFont("helvetica", "bold");
      doc.setFontSize(11);
      doc.setTextColor(18, 61, 42);
      doc.text(text.toUpperCase(), left, y);
      y += 2;
      doc.setDrawColor(25, 135, 84);
      doc.line(left, y, left + maxWidth, y);
      y += 5;
      doc.setFont("helvetica", "normal");
      doc.setFontSize(9.5);
      doc.setTextColor(20, 32, 26);
    };

    const addWrapped = (text: string, bold = false) => {
      doc.setFont("helvetica", bold ? "bold" : "normal");
      const lines = doc.splitTextToSize(text, maxWidth);
      doc.text(lines, left, y);
      y += lines.length * lineGap;
    };

    doc.setFont("helvetica", "bold");
    doc.setFontSize(18);
    doc.setTextColor(18, 61, 42);
    doc.text(PROFILE.name, left, y);
    y += 6;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.setTextColor(60, 75, 68);
    doc.text(`${PROFILE.primaryRole} | ${PROFILE.specialties}`, left, y);
    y += 5;
    doc.setFontSize(9);
    doc.text(
      `${PROFILE.email} | ${PROFILE.phone} | ${PROFILE.linkedinDisplay} | ${PROFILE.githubDisplay}`,
      left,
      y
    );
    y += 4;

    addHeading("Summary");
    addWrapped(PROFILE.aboutParagraphs[0]);

    addHeading("Education");
    EDUCATION_ENTRIES.forEach((edu) => {
      addWrapped(`${edu.institution} — ${edu.degree} (${edu.period}) | ${edu.scoreLabel}: ${edu.scoreValue}`);
    });

    addHeading("Experience");
    EXPERIENCE_ENTRIES.forEach((exp) => {
      const periodSuffix = exp.period ? ` (${exp.period})` : "";
      addWrapped(`${exp.organization} — ${exp.role}${periodSuffix}`, true);
      exp.responsibilities.forEach((r) => addWrapped(`• ${r}`));
    });

    addHeading("Featured Projects");
    FEATURED_PROJECTS.forEach((proj) => {
      const rec = proj.recognition ? ` — ${proj.recognition.badgeText} (${proj.recognition.subBadgeText})` : "";
      addWrapped(`${proj.title}${rec} [${proj.tech.join(", ")}]`, true);
      addWrapped(proj.overview);
    });

    addHeading("Technical Skills");
    SKILL_CATEGORIES.forEach((cat) => {
      addWrapped(`${cat.title}: ${cat.items.join(", ")}`);
    });

    addHeading("Certifications");
    CERTIFICATIONS.forEach((cert) => {
      addWrapped(`• ${cert.title} — ${cert.issuer}`);
    });

    doc.save("Pritanya_M_M_Resume.pdf");
  };

  const downloadResumePdf = async () => {
    setIsGeneratingPdf(true);
    try {
      const targetElement = document.getElementById("printable-resume-container");
      if (!targetElement) {
        generateFallbackTextPdf();
        setDownloadedResume(true);
        setTimeout(() => setDownloadedResume(false), 3000);
        return;
      }

      await new Promise((resolve) => setTimeout(resolve, 80));

      const canvas = await html2canvas(targetElement, {
        scale: 2,
        useCORS: true,
        backgroundColor: "#ffffff",
        logging: false,
      });

      if (!canvas.width || !canvas.height) {
        generateFallbackTextPdf();
      } else {
        const imgData = canvas.toDataURL("image/jpeg", 0.96);
        const pdf = new jsPDF({
          orientation: "portrait",
          unit: "mm",
          format: "a4",
        });
        const imgWidth = 210;
        const imgHeight = (canvas.height * imgWidth) / canvas.width;
        pdf.addImage(imgData, "JPEG", 0, 0, imgWidth, Math.min(imgHeight, 297));
        pdf.save("Pritanya_M_M_Resume.pdf");
      }

      setDownloadedResume(true);
      setTimeout(() => setDownloadedResume(false), 3000);
    } catch {
      generateFallbackTextPdf();
      setDownloadedResume(true);
      setTimeout(() => setDownloadedResume(false), 3000);
    } finally {
      setIsGeneratingPdf(false);
    }
  };

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const name = formData.name.trim();
    const email = formData.email.trim();
    const message = formData.message.trim();

    if (!name || !email || !message) {
      setContactStatus({
        kind: "error",
        message: "Please fill in your name, email address, and message.",
      });
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setContactStatus({
        kind: "error",
        message: "Please enter a valid email address.",
      });
      return;
    }

    setIsSendingContact(true);
    setContactStatus(null);

    const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      `Portfolio Inquiry from ${name}`
    )}&body=${encodeURIComponent(`From: ${name} (${email})\n\n${message}`)}`;

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Unable to process your inquiry.");
      }

      if (data.delivered) {
        setContactStatus({
          kind: "delivered",
          message: data.message,
        });
        setFormData({ name: "", email: "", message: "" });
      } else {
        setContactStatus({
          kind: "unconfigured",
          message: data.message,
          referenceId: data.referenceId,
          mailtoHref,
        });
      }
    } catch (err: unknown) {
      setContactStatus({
        kind: "error",
        message:
          err instanceof Error
            ? err.message
            : `Unable to submit right now. Please email ${PROFILE.email} directly.`,
        mailtoHref,
      });
    } finally {
      setIsSendingContact(false);
    }
  };

  const getSkillIcon = (id: string) => {
    switch (id) {
      case "programming":
        return <Code2 className="w-4.5 h-4.5" />;
      case "analytics":
        return <BarChart3 className="w-4.5 h-4.5" />;
      case "ai-ml":
        return <BrainCircuit className="w-4.5 h-4.5" />;
      case "libraries":
        return <Layers className="w-4.5 h-4.5" />;
      case "tools":
        return <Wrench className="w-4.5 h-4.5" />;
      default:
        return <Database className="w-4.5 h-4.5" />;
    }
  };

  const filteredSkillCategories =
    activeSkillFilter === "all"
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((cat) => cat.id === activeSkillFilter);

  const tickerItems = [
    { label: "MACHINE LEARNING", sub: "PREDICTIVE MODELLING" },
    { label: "DATA ANALYTICS", sub: "SQL · POWER BI · TABLEAU" },
    { label: "FULL-STACK DEV", sub: "NODE.JS · REACT · POSTGRES" },
    { label: "COMPUTER VISION", sub: "YOLOV8 · REAL-TIME AI" },
    { label: "NEWGEN IEDC", sub: "FUNDED INNOVATION" },
    { label: "ARHITHA AGROBOT", sub: "FULL-STACK INTERN" },
  ];

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-10 relative z-10 space-y-16 sm:space-y-24">
      {/* 1. HERO MASTER CARD */}
      <motion.section
        id="hero"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="scroll-mt-24 rounded-[32px] md:rounded-[48px] bg-[var(--bg-inner)] p-6 sm:p-8 md:p-12 border border-[var(--border)] relative overflow-hidden shadow-[var(--card-glow)]"
      >
        {/* Subtle grid dot overlay */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(rgba(18,61,42,0.08)_1px,transparent_1px)] dark:bg-[radial-gradient(rgba(163,217,119,0.08)_1px,transparent_1px)] [background-size:18px_18px] pointer-events-none opacity-65"
        />
        {/* Subtle corner sage glow */}
        <div
          aria-hidden="true"
          className="absolute -top-24 -right-24 w-72 h-72 rounded-full blur-3xl pointer-events-none opacity-30 bg-[#A3D977]"
        />

        {/* Top Utility Strip inside Master Card */}
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[var(--border)] pb-5">
          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href={`mailto:${PROFILE.email}`}
              className="text-xs font-mono text-[var(--text-muted)] hover:text-[#123D2A] dark:hover:text-[#A3D977] transition"
            >
              {PROFILE.email}
            </a>
            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[var(--bg-subtle)] hover:bg-[#123D2A] hover:text-white dark:hover:bg-[#A3D977] dark:hover:text-[#101F18] text-[11px] font-mono font-medium text-[var(--text)] transition cursor-pointer"
            >
              {copiedEmail ? (
                <>
                  <Check className="w-3 h-3 text-[#198754] dark:text-[#101F18]" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3 h-3" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>

          <div className="flex items-center gap-3 text-xs font-mono text-[var(--text-muted)]">
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 hover:text-[#123D2A] dark:hover:text-[#A3D977] transition"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>
            <span aria-hidden="true">/</span>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 hover:text-[#123D2A] dark:hover:text-[#A3D977] transition"
            >
              <span>GitHub</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>
          </div>
        </div>

        {/* Hero Split Content */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center py-8 sm:py-10">
          <div className="lg:col-span-8 space-y-5 text-center lg:text-left">
            <div className="space-y-2.5">
              <h1 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl lg:text-[4rem] tracking-tight text-[#123D2A] dark:text-[#A3D977] leading-[1.03]">
                {PROFILE.name}
              </h1>
              <div className="space-y-1">
                <p className="text-sm sm:text-base font-mono font-semibold tracking-[0.14em] uppercase text-[#198754] dark:text-[#2FB377]">
                  {PROFILE.primaryRole}
                </p>
                <p className="text-xs font-mono text-[var(--text-muted)]">
                  {PROFILE.specialties}
                </p>
              </div>
            </div>

            <h2
              className="font-display font-semibold text-lg sm:text-xl lg:text-2xl tracking-tight text-[var(--text)] leading-snug max-w-2xl mx-auto lg:mx-0"
              style={{ textWrap: "balance" }}
            >
              {PROFILE.headline}
            </h2>

            <p className="text-sm sm:text-base text-[var(--text-muted)] leading-relaxed max-w-2xl mx-auto lg:mx-0">
              {PROFILE.heroSummary}
            </p>

            {/* Hero Action Buttons */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-2">
              <button
                type="button"
                onClick={() => onScrollToSection("projects")}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#123D2A] text-white hover:bg-[#198754] dark:bg-[#A3D977] dark:text-[#101F18] dark:hover:bg-[#b8e592] text-xs sm:text-sm font-semibold transition shadow-sm cursor-pointer whitespace-nowrap"
              >
                <span>Explore Projects</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={downloadResumePdf}
                disabled={isGeneratingPdf}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-[#123D2A]/25 dark:border-[#A3D977]/30 bg-[var(--bg-subtle)]/70 hover:border-[#198754] text-[var(--text)] text-xs sm:text-sm font-semibold transition cursor-pointer whitespace-nowrap disabled:opacity-60"
              >
                {isGeneratingPdf ? (
                  <>
                    <Clock className="w-4 h-4 animate-spin text-[#198754]" />
                    <span>Preparing PDF...</span>
                  </>
                ) : downloadedResume ? (
                  <>
                    <Check className="w-4 h-4 text-[#198754] dark:text-[#A3D977]" />
                    <span>Resume Downloaded</span>
                  </>
                ) : (
                  <>
                    <Download className="w-4 h-4 text-[#198754] dark:text-[#A3D977]" />
                    <span>Download Resume</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => onScrollToSection("contact")}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-[var(--border)] hover:border-[#198754] text-[var(--text)] text-xs sm:text-sm font-semibold transition cursor-pointer whitespace-nowrap"
              >
                <Mail className="w-4 h-4 text-[#198754] dark:text-[#A3D977]" />
                <span>Contact Me</span>
              </button>
            </div>
          </div>

          {/* Uploaded Real Profile Photograph */}
          <div className="lg:col-span-4 flex flex-col items-center">
            <div className="relative w-60 h-60 sm:w-72 sm:h-72 lg:w-[300px] lg:h-[300px] aspect-square rounded-[28px] overflow-hidden border-2 border-[#123D2A]/25 dark:border-[#A3D977]/35 ring-4 ring-[#198754]/10 bg-[#F5F8F3] shadow-xl">
              {!avatarError ? (
                <img
                  src={PROFILE.avatarUrl}
                  alt={`${PROFILE.displayName} — ${PROFILE.primaryRole}`}
                  onError={() => setAvatarError(true)}
                  className="w-full h-full object-cover object-[51%_20%] scale-[1.06] origin-[51%_18%]"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#123D2A] to-[#198754] text-white p-6 text-center">
                  <span className="font-display font-bold text-4xl tracking-tight">
                    PM
                  </span>
                  <span className="text-xs font-mono opacity-85 mt-2">
                    {PROFILE.displayName}
                  </span>
                </div>
              )}
            </div>
            <div className="mt-3 text-center text-xs font-mono text-[var(--text-muted)]">
              <span>{PROFILE.displayName}</span>
              <span aria-hidden="true"> · </span>
              <span>B.E. AI &amp; ML (2022–2026)</span>
            </div>
          </div>
        </div>

        {/* Integrated Marquee Ticker */}
        <div className="relative z-10 w-[calc(100%+3rem)] sm:w-[calc(100%+4rem)] md:w-[calc(100%+6rem)] -mx-6 sm:-mx-8 md:-mx-12 pt-6 border-t border-[var(--border)] overflow-hidden">
          <div className="ticker-container opacity-75">
            <div className="ticker-track flex items-center gap-14 md:gap-20">
              {[0, 1].map((dupIdx) => (
                <div
                  key={dupIdx}
                  aria-hidden={dupIdx === 1}
                  className="flex items-center gap-14 md:gap-20 shrink-0"
                >
                  {tickerItems.map((item) => (
                    <div
                      key={`${dupIdx}-${item.label}`}
                      className="flex flex-col items-center justify-center select-none shrink-0 min-w-[140px]"
                    >
                      <span className="font-display font-bold text-xs sm:text-sm tracking-[0.12em] text-[#123D2A] dark:text-[#A3D977]">
                        {item.label}
                      </span>
                      <span className="text-[9px] font-mono tracking-widest text-[var(--text-muted)] mt-0.5">
                        {item.sub}
                      </span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.section>

      {/* 2. ABOUT ME SECTION */}
      <section id="about" className="scroll-mt-24 space-y-6">
        <div className="space-y-1.5">
          <span className="text-xs font-mono font-semibold text-[#198754] dark:text-[#A3D977] tracking-wider uppercase">
            About Me
          </span>
          <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-[var(--text)]">
            Engineering Intelligent Systems &amp; Data-Driven Products
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 bento-card rounded-[28px] p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-4 text-sm sm:text-base text-[var(--text)] leading-relaxed">
              {PROFILE.aboutParagraphs.map((para, index) => (
                <p
                  key={index}
                  className={index === 1 ? "text-[var(--text-muted)]" : ""}
                >
                  {para}
                </p>
              ))}
            </div>

            <div className="pt-5 border-t border-[var(--border)] grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
              <div>
                <span className="font-mono text-[var(--text-muted)] block">
                  Degree
                </span>
                <span className="font-semibold text-[var(--text)] mt-0.5 block">
                  B.E. AI &amp; Machine Learning
                </span>
              </div>
              <div>
                <span className="font-mono text-[var(--text-muted)] block">
                  Academic Standing
                </span>
                <span className="font-semibold text-[#123D2A] dark:text-[#A3D977] mt-0.5 block tabular-nums">
                  CGPA 8.99 (2022–2026)
                </span>
              </div>
              <div>
                <span className="font-mono text-[var(--text-muted)] block">
                  Current Role
                </span>
                <span className="font-semibold text-[var(--text)] mt-0.5 block">
                  Full-Stack Intern · Arhitha Agrobot
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-4 justify-between">
            {FOCUS_AREAS.map((area, idx) => (
              <div
                key={area.title}
                className="bento-card rounded-2xl p-5 flex items-start gap-4 flex-1"
              >
                <div className="p-2.5 rounded-xl bg-[#198754]/12 text-[#198754] dark:text-[#A3D977] shrink-0">
                  {idx === 0 ? (
                    <BrainCircuit className="w-5 h-5" />
                  ) : idx === 1 ? (
                    <BarChart3 className="w-5 h-5" />
                  ) : (
                    <Code2 className="w-5 h-5" />
                  )}
                </div>
                <div className="space-y-1">
                  <h3 className="font-display font-semibold text-base text-[var(--text)]">
                    {area.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                    {area.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. TECHNICAL SKILLS SECTION */}
      <section id="skills" className="scroll-mt-24 space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <span className="text-xs font-mono font-semibold text-[#198754] dark:text-[#A3D977] tracking-wider uppercase">
              Technical Skills
            </span>
            <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-[var(--text)]">
              Capabilities &amp; Core Stack
            </h2>
          </div>

          {/* Interactive Skill Category Filter */}
          <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-[var(--bg-inner)] border border-[var(--border)]">
            <button
              type="button"
              onClick={() => setActiveSkillFilter("all")}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition cursor-pointer whitespace-nowrap ${
                activeSkillFilter === "all"
                  ? "bg-[#123D2A] text-white dark:bg-[#A3D977] dark:text-[#101F18]"
                  : "text-[var(--text-muted)] hover:text-[var(--text)]"
              }`}
            >
              All
            </button>
            {SKILL_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveSkillFilter(cat.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition cursor-pointer whitespace-nowrap ${
                  activeSkillFilter === cat.id
                    ? "bg-[#123D2A] text-white dark:bg-[#A3D977] dark:text-[#101F18]"
                    : "text-[var(--text-muted)] hover:text-[var(--text)]"
                }`}
              >
                {cat.title}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredSkillCategories.map((category) => (
            <div
              key={category.id}
              className="bento-card rounded-[24px] p-6 flex flex-col justify-between gap-5"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <h3 className="font-display font-bold text-base sm:text-lg text-[var(--text)]">
                    {category.title}
                  </h3>
                  <div className="p-2 rounded-xl bg-[#198754]/12 text-[#198754] dark:text-[#A3D977]">
                    {getSkillIcon(category.id)}
                  </div>
                </div>
                <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                  {category.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 pt-2 border-t border-[var(--border)]">
                {category.items.map((skill) => (
                  <span
                    key={skill}
                    className="text-xs font-mono font-medium px-3 py-1.5 rounded-lg bg-[var(--bg-subtle)] text-[#123D2A] dark:text-[#F0F5F1] border border-[var(--border)]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. FEATURED PROJECTS SECTION — MAIN HIGHLIGHT CASE STUDIES */}
      <section id="projects" className="scroll-mt-24 space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[var(--border)] pb-5">
          <div className="space-y-2">
            <span className="text-xs font-mono font-semibold text-[#198754] dark:text-[#A3D977] tracking-wider uppercase">
              Featured Projects &amp; Case Studies
            </span>
            <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-[var(--text)]">
              Engineering Innovations &amp; Applied AI Systems
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-muted)] max-w-3xl leading-relaxed">
              In-depth technical case studies spanning computer vision, IoT hardware integration, AR/VR monitoring, predictive churn analytics, and machine learning recommendation engines.
            </p>
          </div>
        </div>

        <div className="space-y-10">
          {FEATURED_PROJECTS.map((project, idx) => {
            const isNoPerch = project.id === "noperchxr";
            const isChurnRadar = project.id === "churnradar";
            const isFlagship = isNoPerch || isChurnRadar;
            const isImageBroken = Boolean(brokenProjectImages[project.id]);
            const isExpanded = Boolean(expandedProjects[project.id]);

            return (
              <article
                key={project.id}
                className={`bento-card rounded-[32px] overflow-hidden transition-all duration-300 ${
                  isNoPerch
                    ? "ring-2 ring-[#D4AF37]/60 dark:ring-[#F5D061]/50 shadow-[0_18px_48px_rgba(18,61,42,0.16)]"
                    : isChurnRadar
                    ? "ring-2 ring-[#198754]/40 dark:ring-[#A3D977]/40 shadow-[0_16px_42px_rgba(18,61,42,0.12)]"
                    : ""
                }`}
              >
                {/* Top Split: Banner Visual + Core Overview */}
                <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                  {/* Large Project Banner Visual */}
                  <div
                    className={`lg:col-span-5 relative aspect-[4/3] lg:aspect-auto lg:min-h-[360px] lg:h-full overflow-hidden group cursor-pointer ${
                      isNoPerch
                        ? "bg-[#0d2419]"
                        : isChurnRadar
                        ? "bg-[#101F18]"
                        : "bg-[#e7efe2] dark:bg-[#162920]"
                    }`}
                    onClick={() => setSelectedProject(project)}
                  >
                    {!isImageBroken && project.image ? (
                      <img
                        src={project.image}
                        alt={project.title}
                        onError={() =>
                          setBrokenProjectImages((prev) => ({
                            ...prev,
                            [project.id]: true,
                          }))
                        }
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <div className="w-full h-full min-h-[260px] flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#123D2A] via-[#174d35] to-[#198754] text-white">
                        <div className="w-14 h-14 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center mb-3 text-[#A3D977]">
                          {isChurnRadar ? (
                            <BarChart3 className="w-7 h-7" />
                          ) : isNoPerch ? (
                            <BrainCircuit className="w-7 h-7" />
                          ) : (
                            <Layers className="w-7 h-7" />
                          )}
                        </div>
                        <p className="font-display font-bold text-xl tracking-tight">
                          {project.shortTitle}
                        </p>
                        <p className="text-xs font-mono text-[#A3D977] mt-1">
                          {project.tech.slice(0, 4).join(" · ")}
                        </p>
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#101F18]/90 via-[#101F18]/25 to-transparent" />

                    <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between gap-2 text-xs font-mono text-white">
                      <span className="text-[#A3D977] font-medium">
                        {project.domainTag}
                      </span>
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-black/55 backdrop-blur-sm border border-white/15 text-[11px]">
                        {project.compactFeatured ? "Quick View" : "Case Study Modal"}
                        <ArrowUpRight className="w-3 h-3" />
                      </span>
                    </div>
                  </div>

                  {/* Right Overview Column */}
                  <div className="lg:col-span-7 p-6 sm:p-8 lg:p-9 flex flex-col justify-between gap-5">
                    <div className="space-y-4">
                      {/* Subtitle + Prominent Recognition Badge */}
                      <div className="flex flex-wrap items-center justify-between gap-2.5">
                        <span className="text-xs font-mono text-[#198754] dark:text-[#A3D977] font-semibold">
                          0{idx + 1}. {project.subtitle}
                        </span>

                        {!project.recognition && isFlagship && project.highlightNote && (
                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#123D2A] text-[#A3D977] dark:bg-[#A3D977] dark:text-[#101F18] text-xs font-semibold">
                            <Sparkles className="w-3.5 h-3.5" />
                            <span>{project.highlightNote}</span>
                          </span>
                        )}
                      </div>

                      {/* Title & Prominent Funding Highlight */}
                      <div className="space-y-2.5">
                        {project.recognition && (
                          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-[#123D2A] to-[#1a5238] border border-[#D4AF37]/80 text-[#F5D061] shadow-md">
                            <Award className="w-4 h-4 text-[#F5D061] shrink-0" />
                            <span className="text-xs sm:text-[13px] font-mono font-bold tracking-wide">
                              {project.recognition.badgeText}
                            </span>
                          </div>
                        )}

                        <h3 className="font-display font-bold text-2xl sm:text-[1.7rem] text-[var(--text)] leading-snug">
                          <button
                            type="button"
                            onClick={() => setSelectedProject(project)}
                            className="text-left hover:text-[#198754] dark:hover:text-[#A3D977] transition cursor-pointer"
                          >
                            {project.title}
                          </button>
                        </h3>

                        <div className="space-y-1">
                          {project.compactFeatured && (
                            <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#198754] dark:text-[#A3D977] block">
                              Overview
                            </span>
                          )}
                          <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                            {project.overview}
                          </p>
                        </div>
                      </div>

                      {/* Concise Featured Card Layout (NoPerchXR) */}
                      {project.compactFeatured ? (
                        <div className="space-y-4">
                          <div className="space-y-2">
                            <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#198754] dark:text-[#A3D977] block">
                              Key Contributions
                            </span>
                            <ul className="space-y-1.5">
                              {project.contributions.map((item) => (
                                <li
                                  key={item}
                                  className="flex items-start gap-2 text-xs sm:text-sm text-[var(--text)] leading-relaxed"
                                >
                                  <CheckCircle2 className="w-4 h-4 text-[#198754] dark:text-[#A3D977] shrink-0 mt-0.5" />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          {project.recognition && (
                            <div className="px-4 py-3 rounded-2xl bg-gradient-to-r from-[#123D2A]/8 via-[#198754]/8 to-transparent dark:from-[#123D2A]/55 dark:to-[#101F18]/60 border border-[#D4AF37]/45 flex items-start gap-2.5">
                              <Award className="w-4 h-4 text-[#b38710] dark:text-[#F5D061] shrink-0 mt-0.5" />
                              <p className="text-xs sm:text-sm text-[var(--text)] leading-relaxed">
                                <span className="font-semibold text-[#123D2A] dark:text-[#F5D061]">
                                  Recognition:{" "}
                                </span>
                                {project.recognition.description}
                              </p>
                            </div>
                          )}
                        </div>
                      ) : (
                        <>
                          {/* Problem Statement & Project Objective */}
                          {project.problemStatement && project.objective && (
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                              <div className="p-4 rounded-2xl bg-[var(--bg-subtle)]/70 border border-[var(--border)]">
                                <span className="text-[11px] font-mono font-semibold text-[#123D2A] dark:text-[#A3D977] block mb-1">
                                  Problem Statement
                                </span>
                                <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                                  {project.problemStatement}
                                </p>
                              </div>
                              <div className="p-4 rounded-2xl bg-[var(--bg-subtle)]/70 border border-[var(--border)]">
                                <span className="text-[11px] font-mono font-semibold text-[#123D2A] dark:text-[#A3D977] flex items-center gap-1.5 mb-1">
                                  <Target className="w-3.5 h-3.5" />
                                  <span>Project Objective</span>
                                </span>
                                <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                                  {project.objective}
                                </p>
                              </div>
                            </div>
                          )}

                          {/* Personal Contribution Summary */}
                          {project.myContribution && (
                            <div className="p-3.5 rounded-2xl bg-[#123D2A]/5 dark:bg-[#A3D977]/8 border border-[#198754]/20">
                              <span className="text-[11px] font-mono font-semibold text-[#123D2A] dark:text-[#A3D977] block mb-0.5">
                                My Contribution
                              </span>
                              <p className="text-xs sm:text-sm text-[var(--text)] leading-relaxed">
                                {project.myContribution}
                              </p>
                            </div>
                          )}
                        </>
                      )}
                    </div>

                    {/* Individual Technology Stack Tags */}
                    <div className="space-y-3 pt-3 border-t border-[var(--border)]">
                      <div className="flex flex-wrap gap-1.5">
                        {project.tech.map((tech) => (
                          <span
                            key={tech}
                            className="text-xs font-mono px-2.5 py-1 rounded-lg bg-[var(--bg-subtle)] text-[#123D2A] dark:text-[#A3D977] border border-[var(--border)]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {((!project.compactFeatured && project.technicalImplementation) ||
                        project.githubUrl ||
                        project.liveDemoUrl) && (
                        <div className="flex flex-wrap items-center gap-3">
                          {!project.compactFeatured && project.technicalImplementation && (
                            <button
                              type="button"
                              onClick={() => toggleProjectImplementation(project.id)}
                              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#123D2A] text-white hover:bg-[#198754] dark:bg-[#A3D977] dark:text-[#101F18] dark:hover:bg-[#b8e592] text-xs font-semibold transition cursor-pointer"
                            >
                              <span>
                                {isExpanded ? "Hide Technical Details" : "View Full Details"}
                              </span>
                              {isExpanded ? (
                                <ChevronUp className="w-3.5 h-3.5" />
                              ) : (
                                <ChevronDown className="w-3.5 h-3.5" />
                              )}
                            </button>
                          )}

                          {project.githubUrl && (
                            <a
                              href={project.githubUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-[var(--border)] hover:border-[#198754] text-xs font-semibold text-[var(--text)] transition"
                            >
                              <Github className="w-3.5 h-3.5" />
                              <span>GitHub</span>
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          )}

                          {project.liveDemoUrl && (
                            <a
                              href={project.liveDemoUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-[var(--border)] hover:border-[#198754] text-xs font-semibold text-[var(--text)] transition"
                            >
                              <span>Live Demo</span>
                              <ExternalLink className="w-3 h-3" />
                            </a>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* System Workflow Diagram (Only for Detailed Case Studies) */}
                {!project.compactFeatured && project.workflowSteps && project.workflowSteps.length > 0 && (
                  <div className="px-6 sm:px-8 lg:px-9 py-5 border-t border-[var(--border)] bg-[var(--bg)]/45 space-y-2.5">
                    <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#198754] dark:text-[#A3D977] block">
                      System Architecture &amp; Technical Workflow
                    </span>
                    <div className="flex flex-wrap items-center gap-2">
                      {project.workflowSteps.map((step, stepIdx) => (
                        <React.Fragment key={step}>
                          <div className="px-3 py-2 rounded-xl bg-[var(--bg-inner)] border border-[var(--border)] text-xs font-mono text-[var(--text)] flex items-center gap-2 shadow-xs">
                            <span className="text-[10px] font-bold text-[#198754] dark:text-[#A3D977] tabular-nums">
                              0{stepIdx + 1}
                            </span>
                            <span>{step}</span>
                          </div>
                          {stepIdx < project.workflowSteps.length - 1 && (
                            <ArrowRight className="w-3.5 h-3.5 text-[#198754] dark:text-[#A3D977] shrink-0" />
                          )}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                )}

                {/* Expandable Detailed Case Study Body (Technical Implementation + Key Features) */}
                {!project.compactFeatured && isExpanded && project.technicalImplementation && (
                  <div className="px-6 sm:px-8 lg:px-9 py-6 border-t border-[var(--border)] bg-[var(--bg-inner)] space-y-6">
                    <div className="space-y-4">
                      <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-[#123D2A] dark:text-[#A3D977]">
                        <Cpu className="w-4 h-4" />
                        <span>Technical Implementation</span>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {project.technicalImplementation.map((techSec) => (
                          <div
                            key={techSec.title}
                            className="p-4 sm:p-5 rounded-2xl bg-[var(--bg-subtle)]/55 border border-[var(--border)] space-y-2.5"
                          >
                            <h4 className="font-display font-bold text-sm sm:text-base text-[#123D2A] dark:text-[#A3D977]">
                              {techSec.title}
                            </h4>
                            <ul className="space-y-1.5">
                              {techSec.points.map((pt) => (
                                <li
                                  key={pt}
                                  className="flex items-start gap-2 text-xs sm:text-sm text-[var(--text)] leading-relaxed"
                                >
                                  <CheckCircle2 className="w-3.5 h-3.5 text-[#198754] dark:text-[#A3D977] shrink-0 mt-1" />
                                  <span>{pt}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </div>

                    {project.keyFeatures && (
                      <div className="p-5 rounded-2xl bg-[var(--bg-subtle)]/40 border border-[var(--border)] space-y-3">
                        <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[var(--text-muted)] block">
                          Key Features
                        </span>
                        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {project.keyFeatures.map((feat) => (
                            <li
                              key={feat}
                              className="flex items-start gap-2 text-xs sm:text-sm text-[var(--text)] leading-snug"
                            >
                              <CheckCircle2 className="w-4 h-4 text-[#198754] dark:text-[#A3D977] shrink-0 mt-0.5" />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>

      {/* 5. PROFESSIONAL EXPERIENCE — PRIMARY INTERNSHIP */}
      <section id="experience" className="scroll-mt-24 space-y-8">
        <div className="space-y-1.5 border-b border-[var(--border)] pb-5">
          <span className="text-xs font-mono font-semibold text-[#198754] dark:text-[#A3D977] tracking-wider uppercase">
            Professional Experience
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-[var(--text)]">
            Industry Experience
          </h2>
        </div>

        {/* Timeline Experience Cards */}
        <div className="relative border-l-2 border-[#198754]/35 dark:border-[#A3D977]/35 ml-2 sm:ml-3 pl-6 sm:pl-8 space-y-8">
          {EXPERIENCE_ENTRIES.map((entry) => {
            const isRespOpen = Boolean(expandedResponsibilities[entry.organization]);
            return (
              <article
                key={entry.organization}
                className="relative bento-card rounded-[28px] sm:rounded-[32px] p-6 sm:p-8 lg:p-9 space-y-6 ring-1 ring-[#198754]/25 dark:ring-[#A3D977]/25"
              >
                {/* Timeline node marker */}
                <div
                  aria-hidden="true"
                  className="absolute -left-[33px] sm:-left-[41px] top-8 w-4 h-4 rounded-full bg-[#123D2A] dark:bg-[#A3D977] ring-4 ring-[var(--bg)] border-2 border-[#A3D977] dark:border-[#101F18]"
                />

                {/* Company Name, Role, Product & Duration Header */}
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 border-b border-[var(--border)] pb-5">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-[#123D2A]/10 dark:bg-[#A3D977]/15 text-xs font-mono font-semibold text-[#123D2A] dark:text-[#A3D977] uppercase tracking-wider">
                        <Briefcase className="w-3.5 h-3.5" />
                        <span>Full-Stack &amp; Mobile Internship</span>
                      </span>
                      {entry.productName && (
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#198754]/12 dark:bg-[#198754]/25 border border-[#198754]/30 text-xs font-mono font-semibold text-[#123D2A] dark:text-[#A3D977]">
                          <Layers className="w-3.5 h-3.5" />
                          <span>Product: {entry.productName}</span>
                        </span>
                      )}
                    </div>
                    <h3 className="font-display font-bold text-2xl sm:text-3xl text-[var(--text)] tracking-tight">
                      {entry.organization}
                    </h3>
                    <p className="text-base sm:text-lg font-semibold text-[#198754] dark:text-[#A3D977]">
                      {entry.role}
                    </p>
                  </div>

                  {entry.period && (
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border)] text-xs sm:text-sm font-mono font-medium text-[var(--text)] tabular-nums shrink-0 self-start">
                      <Calendar className="w-4 h-4 text-[#198754] dark:text-[#A3D977]" />
                      <span>{entry.period}</span>
                    </div>
                  )}
                </div>

                {/* About the Application (KrishiVeda) */}
                {entry.aboutApplication && entry.aboutApplication.length > 0 ? (
                  <div className="p-5 rounded-2xl bg-[var(--bg-subtle)]/55 border border-[var(--border)] space-y-2.5">
                    <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#123D2A] dark:text-[#A3D977] block">
                      About the Application — KrishiVeda
                    </span>
                    <div className="space-y-2.5 text-sm sm:text-base text-[var(--text)] leading-relaxed max-w-4xl">
                      {entry.aboutApplication.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[var(--text-muted)] block">
                      Role Description
                    </span>
                    <p className="text-sm sm:text-base text-[var(--text)] leading-relaxed max-w-4xl">
                      {entry.description}
                    </p>
                  </div>
                )}

                {/* Technology Stack */}
                {entry.techStack && entry.techStack.length > 0 && (
                  <div className="space-y-2.5">
                    <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[var(--text-muted)] block">
                      Technology Stack
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {entry.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="text-xs font-mono font-medium px-3 py-1.5 rounded-lg bg-[var(--bg-subtle)] text-[#123D2A] dark:text-[#A3D977] border border-[var(--border)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Expandable Technical Contributions */}
                <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg)]/55 overflow-hidden">
                  <button
                    type="button"
                    onClick={() => toggleExperienceResponsibilities(entry.organization)}
                    aria-expanded={isRespOpen}
                    className="w-full px-5 py-4 flex items-center justify-between gap-3 text-left hover:bg-[var(--bg-subtle)]/50 transition cursor-pointer"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="font-display font-bold text-sm sm:text-base text-[#123D2A] dark:text-[#A3D977]">
                        My Technical Contributions
                      </span>
                      <span className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-[var(--bg-subtle)] text-[var(--text-muted)] border border-[var(--border)] tabular-nums">
                        {entry.responsibilityGroups ? entry.responsibilityGroups.length : entry.responsibilities.length} areas
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[var(--text-muted)]">
                      <span>{isRespOpen ? "Hide Details" : "Show Details"}</span>
                      {isRespOpen ? (
                        <ChevronUp className="w-4 h-4 shrink-0" />
                      ) : (
                        <ChevronDown className="w-4 h-4 shrink-0" />
                      )}
                    </span>
                  </button>

                  {isRespOpen && (
                    <div className="px-5 pb-5 pt-3 border-t border-[var(--border)]">
                      {entry.responsibilityGroups && entry.responsibilityGroups.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {entry.responsibilityGroups.map((group) => (
                            <div
                              key={group.id}
                              className="p-4 rounded-xl bg-[var(--bg-subtle)]/45 border border-[var(--border)] space-y-2.5"
                            >
                              <h4 className="font-display font-bold text-sm text-[#123D2A] dark:text-[#A3D977]">
                                {group.title}
                              </h4>
                              <ul className="space-y-1.5">
                                {group.points.map((pt) => (
                                  <li
                                    key={pt}
                                    className="flex items-start gap-2 text-xs sm:text-sm text-[var(--text)] leading-relaxed"
                                  >
                                    <CheckCircle2 className="w-3.5 h-3.5 text-[#198754] dark:text-[#A3D977] shrink-0 mt-1" />
                                    <span>{pt}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                          {entry.responsibilities.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2.5 text-xs sm:text-sm text-[var(--text)] leading-relaxed p-3 rounded-xl bg-[var(--bg-subtle)]/45 border border-[var(--border)]"
                            >
                              <CheckCircle2 className="w-4 h-4 text-[#198754] dark:text-[#A3D977] shrink-0 mt-0.5" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 6. SEPARATE SECTION: LEADERSHIP & ACTIVITIES */}
      <section id="leadership" className="scroll-mt-24 space-y-6">
        <div className="space-y-1.5 border-b border-[var(--border)] pb-5">
          <span className="text-xs font-mono font-semibold text-[#198754] dark:text-[#A3D977] tracking-wider uppercase">
            Campus &amp; Community
          </span>
          <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-[var(--text)]">
            Leadership &amp; Activities
          </h2>
        </div>

        <div className="bento-card rounded-[28px] p-6 sm:p-8 space-y-5">
          <div className="flex items-center justify-between border-b border-[var(--border)] pb-4">
            <h3 className="font-display font-bold text-lg sm:text-xl text-[var(--text)]">
              Student Chapter Involvement
            </h3>
            <Award className="w-5 h-5 text-[#198754] dark:text-[#A3D977]" />
          </div>

          <div className="relative border-l border-[#198754]/30 dark:border-[#A3D977]/30 ml-2 pl-6 space-y-5">
            {LEADERSHIP_ENTRIES.map((entry) => (
              <div key={entry.organization} className="relative space-y-3">
                <div className="absolute -left-[31px] top-1.5 w-3.5 h-3.5 rounded-full bg-[#123D2A] dark:bg-[#A3D977] ring-4 ring-[var(--bg-inner)]" />

                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1">
                  <div>
                    <h4 className="font-display font-bold text-base sm:text-lg text-[var(--text)]">
                      {entry.role}
                    </h4>
                    <p className="text-sm font-semibold text-[#198754] dark:text-[#A3D977]">
                      {entry.organization}
                    </p>
                  </div>
                  {entry.period && (
                    <span className="text-xs font-mono text-[var(--text-muted)] inline-flex items-center gap-1.5 tabular-nums shrink-0">
                      <Calendar className="w-3.5 h-3.5" />
                      {entry.period}
                    </span>
                  )}
                </div>

                <ul className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1">
                  {entry.responsibilities.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs sm:text-sm text-[var(--text)] leading-relaxed p-3 rounded-xl bg-[var(--bg-subtle)]/45 border border-[var(--border)]"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#198754] dark:text-[#A3D977] shrink-0 mt-1" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. EDUCATION & CERTIFICATIONS */}
      <section id="education" className="scroll-mt-24 space-y-8">
        <div className="space-y-1.5">
          <span className="text-xs font-mono font-semibold text-[#198754] dark:text-[#A3D977] tracking-wider uppercase">
            Academic Background
          </span>
          <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-[var(--text)]">
            Education &amp; Certifications
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Education Timeline Cards */}
          <div className="lg:col-span-7 bento-card rounded-[28px] p-6 sm:p-8 space-y-6">
            <div className="flex items-center justify-between border-b border-[var(--border)] pb-4">
              <h3 className="font-display font-bold text-lg sm:text-xl text-[var(--text)]">
                Education
              </h3>
              <GraduationCap className="w-5 h-5 text-[#198754] dark:text-[#A3D977]" />
            </div>

            <div className="relative border-l border-[#198754]/30 dark:border-[#A3D977]/30 ml-2 pl-6 space-y-6">
              {EDUCATION_ENTRIES.map((edu) => (
                <div
                  key={edu.institution}
                  className="relative flex flex-col sm:flex-row sm:items-start justify-between gap-2 pb-4 border-b border-[var(--border)] last:border-b-0 last:pb-0"
                >
                  <div className="absolute -left-[31px] top-1.5 w-3.5 h-3.5 rounded-full bg-[#198754] dark:bg-[#A3D977] ring-4 ring-[var(--bg-inner)]" />

                  <div className="space-y-1">
                    <h4 className="font-display font-bold text-base text-[var(--text)]">
                      {edu.institution}
                    </h4>
                    <p className="text-xs sm:text-sm text-[var(--text-muted)]">
                      {edu.degree}
                    </p>
                  </div>

                  <div className="sm:text-right shrink-0 space-y-0.5 tabular-nums">
                    <span className="text-xs font-mono text-[var(--text-muted)] block">
                      {edu.period}
                    </span>
                    <span className="text-xs font-mono font-semibold text-[#123D2A] dark:text-[#A3D977] block">
                      {edu.scoreLabel}: {edu.scoreValue}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Compact Certifications Cards */}
          <div className="lg:col-span-5 bento-card rounded-[28px] p-6 sm:p-8 space-y-5">
            <div className="flex items-center justify-between border-b border-[var(--border)] pb-4">
              <h3 className="font-display font-bold text-lg sm:text-xl text-[var(--text)]">
                Certifications
              </h3>
              <FileBadge2 className="w-5 h-5 text-[#198754] dark:text-[#A3D977]" />
            </div>

            <div className="space-y-3">
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={`${cert.title}-${cert.issuer}`}
                  className="p-3.5 rounded-2xl bg-[var(--bg-subtle)]/65 border border-[var(--border)] flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <h4 className="font-semibold text-sm text-[var(--text)] truncate">
                      {cert.title}
                    </h4>
                    <p className="text-xs font-mono text-[var(--text-muted)] mt-0.5">
                      {cert.issuer}
                    </p>
                  </div>

                  {cert.credentialUrl && (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`View ${cert.title} credential`}
                      className="p-2 rounded-lg border border-[var(--border)] text-[#198754] dark:text-[#A3D977] hover:bg-[#198754]/10 transition shrink-0"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. CLOSING CONTACT SECTION */}
      <section id="contact" className="scroll-mt-24">
        <div className="rounded-[32px] md:rounded-[44px] bg-[var(--bg-inner)] border border-[var(--border)] p-6 sm:p-10 lg:p-12 shadow-[var(--card-glow)] relative overflow-hidden">
          <div
            aria-hidden="true"
            className="absolute -bottom-24 -right-24 w-72 h-72 rounded-full blur-3xl pointer-events-none opacity-25 bg-[#198754]"
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Details */}
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-2.5">
                <span className="text-xs font-mono font-semibold text-[#198754] dark:text-[#A3D977] tracking-wider uppercase">
                  Get In Touch
                </span>
                <h2
                  className="font-display font-extrabold text-2xl sm:text-3xl lg:text-4xl tracking-tight text-[var(--text)] leading-tight"
                  style={{ textWrap: "balance" }}
                >
                  Have an Idea? Let&apos;s Build Something Meaningful.
                </h2>
                <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                  Available for AI/ML, Data Science, Data Analyst, and Software Development roles as well as collaborative engineering projects.
                </p>
              </div>

              <div className="space-y-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-[var(--bg-subtle)]/70 border border-[var(--border)] hover:border-[#198754] transition"
                >
                  <div className="p-2.5 rounded-xl bg-[#123D2A] text-white dark:bg-[#A3D977] dark:text-[#101F18]">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[11px] font-mono text-[var(--text-muted)] block">
                      Email
                    </span>
                    <span className="text-sm font-semibold text-[var(--text)] break-all">
                      {PROFILE.email}
                    </span>
                  </div>
                </a>

                <a
                  href={PROFILE.phoneHref}
                  className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-[var(--bg-subtle)]/70 border border-[var(--border)] hover:border-[#198754] transition"
                >
                  <div className="p-2.5 rounded-xl bg-[#123D2A] text-white dark:bg-[#A3D977] dark:text-[#101F18]">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[11px] font-mono text-[var(--text-muted)] block">
                      Phone
                    </span>
                    <span className="text-sm font-semibold text-[var(--text)] tabular-nums">
                      {PROFILE.phone}
                    </span>
                  </div>
                </a>

                <div className="grid grid-cols-2 gap-3 pt-1">
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-2 p-3 rounded-xl border border-[var(--border)] hover:border-[#198754] text-xs font-semibold text-[var(--text)] transition"
                  >
                    <Linkedin className="w-4 h-4 text-[#198754] dark:text-[#A3D977]" />
                    <span>LinkedIn</span>
                  </a>
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center justify-center gap-2 p-3 rounded-xl border border-[var(--border)] hover:border-[#198754] text-xs font-semibold text-[var(--text)] transition"
                  >
                    <Github className="w-4 h-4 text-[#198754] dark:text-[#A3D977]" />
                    <span>GitHub</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Right Contact Form */}
            <div className="lg:col-span-7 rounded-3xl bg-[var(--bg)]/60 border border-[var(--border)] p-5 sm:p-7">
              <form onSubmit={handleContactSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-name"
                      className="text-xs font-medium text-[var(--text-muted)] block"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, name: e.target.value }))
                      }
                      placeholder="Your name"
                      required
                      className="w-full bg-[var(--bg-inner)] border border-[var(--border)] px-3.5 py-2.5 rounded-xl text-sm text-[var(--text)] focus:outline-none focus:border-[#198754]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="contact-email"
                      className="text-xs font-medium text-[var(--text-muted)] block"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, email: e.target.value }))
                      }
                      placeholder="you@example.com"
                      required
                      className="w-full bg-[var(--bg-inner)] border border-[var(--border)] px-3.5 py-2.5 rounded-xl text-sm text-[var(--text)] focus:outline-none focus:border-[#198754]"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="contact-message"
                    className="text-xs font-medium text-[var(--text-muted)] block"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData((prev) => ({ ...prev, message: e.target.value }))
                    }
                    placeholder="Share details about a role, project, or collaboration..."
                    required
                    className="w-full bg-[var(--bg-inner)] border border-[var(--border)] px-3.5 py-3 rounded-xl text-sm text-[var(--text)] focus:outline-none focus:border-[#198754] resize-none"
                  />
                </div>

                {contactStatus && (
                  <div
                    className={`p-3.5 rounded-xl border text-xs leading-relaxed space-y-2 ${
                      contactStatus.kind === "delivered"
                        ? "bg-[#198754]/10 border-[#198754]/30 text-[#123D2A] dark:text-[#A3D977]"
                        : contactStatus.kind === "unconfigured"
                        ? "bg-amber-500/10 border-amber-500/30 text-[var(--text)]"
                        : "bg-rose-500/10 border-rose-500/30 text-rose-700 dark:text-rose-300"
                    }`}
                  >
                    <div className="flex items-start gap-2">
                      {contactStatus.kind === "delivered" ? (
                        <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-[#198754]" />
                      ) : (
                        <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                      )}
                      <div>
                        <p>{contactStatus.message}</p>
                        {contactStatus.referenceId && (
                          <p className="font-mono text-[11px] opacity-80 mt-1">
                            Inquiry reference: {contactStatus.referenceId}
                          </p>
                        )}
                      </div>
                    </div>

                    {contactStatus.mailtoHref && (
                      <a
                        href={contactStatus.mailtoHref}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#123D2A] text-white dark:bg-[#A3D977] dark:text-[#101F18] font-semibold transition"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        <span>Send Directly via Email Client</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isSendingContact}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-xl bg-[#123D2A] text-white hover:bg-[#198754] dark:bg-[#A3D977] dark:text-[#101F18] dark:hover:bg-[#b8e592] text-sm font-semibold transition cursor-pointer disabled:opacity-50"
                >
                  <span>{isSendingContact ? "Submitting..." : "Send Message"}</span>
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* OFF-SCREEN PRINTABLE RESUME CONTAINER (FOR PDF DOWNLOAD & PRINT) */}
      <div
        id="printable-resume-container"
        style={{
          position: "fixed",
          left: "-9999px",
          top: "0",
          width: "800px",
          backgroundColor: "#ffffff",
          zIndex: -999,
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            padding: "36px 40px",
            maxWidth: "800px",
            margin: "0 auto",
            color: "#14201a",
            backgroundColor: "#ffffff",
            fontFamily: "Arial, sans-serif",
          }}
        >
          <div
            style={{
              textAlign: "center",
              marginBottom: "18px",
              borderBottom: "2px solid #123D2A",
              paddingBottom: "12px",
            }}
          >
            <h1
              style={{
                margin: "0 0 4px 0",
                fontSize: "24pt",
                fontWeight: 800,
                color: "#123D2A",
              }}
            >
              {PROFILE.name}
            </h1>
            <p style={{ margin: "0 0 4px 0", fontSize: "10.5pt", fontWeight: 600, color: "#198754" }}>
              {PROFILE.primaryRole} — {PROFILE.specialties}
            </p>
            <p style={{ margin: "0", fontSize: "9.5pt", color: "#44544c" }}>
              {PROFILE.email} &nbsp;|&nbsp; {PROFILE.phone} &nbsp;|&nbsp; {PROFILE.linkedinDisplay} &nbsp;|&nbsp; {PROFILE.githubDisplay}
            </p>
          </div>

          <div style={{ marginBottom: "14px" }}>
            <h2
              style={{
                fontSize: "10.5pt",
                textTransform: "uppercase",
                letterSpacing: "1px",
                color: "#123D2A",
                borderBottom: "1px solid #d5e2d8",
                paddingBottom: "3px",
                margin: "0 0 6px 0",
              }}
            >
              About
            </h2>
            <p style={{ margin: "0", fontSize: "9.5pt", lineHeight: "1.45" }}>
              {PROFILE.aboutParagraphs[0]}
            </p>
          </div>

          <div style={{ marginBottom: "14px" }}>
            <h2
              style={{
                fontSize: "10.5pt",
                textTransform: "uppercase",
                letterSpacing: "1px",
                color: "#123D2A",
                borderBottom: "1px solid #d5e2d8",
                paddingBottom: "3px",
                margin: "0 0 6px 0",
              }}
            >
              Experience
            </h2>
            {EXPERIENCE_ENTRIES.map((exp) => (
              <div key={exp.organization} style={{ marginBottom: "8px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "10pt", fontWeight: 700 }}>
                  <span>
                    {exp.organization} — {exp.role}
                  </span>
                  {exp.period && (
                    <span style={{ fontWeight: 400, fontSize: "9pt" }}>{exp.period}</span>
                  )}
                </div>
                <ul style={{ margin: "4px 0 0 0", paddingLeft: "18px", fontSize: "9.2pt", lineHeight: "1.4" }}>
                  {exp.responsibilities.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div style={{ marginBottom: "14px" }}>
            <h2
              style={{
                fontSize: "10.5pt",
                textTransform: "uppercase",
                letterSpacing: "1px",
                color: "#123D2A",
                borderBottom: "1px solid #d5e2d8",
                paddingBottom: "3px",
                margin: "0 0 6px 0",
              }}
            >
              Featured Projects
            </h2>
            {FEATURED_PROJECTS.map((proj) => (
              <div key={proj.id} style={{ marginBottom: "8px" }}>
                <div style={{ fontSize: "9.8pt", fontWeight: 700 }}>
                  {proj.title}{" "}
                  {proj.recognition && (
                    <span style={{ color: "#198754", fontWeight: 700 }}>
                      [{proj.recognition.badgeText}]{" "}
                    </span>
                  )}
                  <span style={{ fontWeight: 400, color: "#52635A" }}>
                    ({proj.tech.join(", ")})
                  </span>
                </div>
                <p style={{ margin: "2px 0", fontSize: "9.2pt", lineHeight: "1.35" }}>
                  {proj.overview}
                </p>
              </div>
            ))}
          </div>

          <div style={{ marginBottom: "14px" }}>
            <h2
              style={{
                fontSize: "10.5pt",
                textTransform: "uppercase",
                letterSpacing: "1px",
                color: "#123D2A",
                borderBottom: "1px solid #d5e2d8",
                paddingBottom: "3px",
                margin: "0 0 6px 0",
              }}
            >
              Education
            </h2>
            {EDUCATION_ENTRIES.map((edu) => (
              <div
                key={edu.institution}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: "9.5pt",
                  marginBottom: "4px",
                }}
              >
                <div>
                  <strong>{edu.institution}</strong> — {edu.degree} ({edu.scoreLabel}: {edu.scoreValue})
                </div>
                <span>{edu.period}</span>
              </div>
            ))}
          </div>

          <div style={{ marginBottom: "14px" }}>
            <h2
              style={{
                fontSize: "10.5pt",
                textTransform: "uppercase",
                letterSpacing: "1px",
                color: "#123D2A",
                borderBottom: "1px solid #d5e2d8",
                paddingBottom: "3px",
                margin: "0 0 6px 0",
              }}
            >
              Technical Skills
            </h2>
            <div style={{ fontSize: "9.2pt", lineHeight: "1.45" }}>
              {SKILL_CATEGORIES.map((cat) => (
                <div key={cat.id}>
                  <strong>{cat.title}:</strong> {cat.items.join(", ")}
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2
              style={{
                fontSize: "10.5pt",
                textTransform: "uppercase",
                letterSpacing: "1px",
                color: "#123D2A",
                borderBottom: "1px solid #d5e2d8",
                paddingBottom: "3px",
                margin: "0 0 6px 0",
              }}
            >
              Certifications &amp; Leadership
            </h2>
            <p style={{ margin: "0 0 4px 0", fontSize: "9.2pt" }}>
              <strong>Leadership:</strong> JNNACM Student Chapter — Member, Event Team (December 2024 – December 2025)
            </p>
            <p style={{ margin: "0", fontSize: "9.2pt" }}>
              <strong>Certifications:</strong>{" "}
              {CERTIFICATIONS.map((c) => `${c.title} (${c.issuer})`).join(" · ")}
            </p>
          </div>
        </div>
      </div>

      {/* Project Detail Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      {/* Resume Download Toast */}
      {downloadedResume && (
        <div className="fixed bottom-6 left-6 z-50">
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="flex items-center gap-2.5 px-4 py-3 rounded-xl bg-[#123D2A] text-white text-xs sm:text-sm shadow-xl border border-[#A3D977]/30"
          >
            <Check className="w-4 h-4 text-[#A3D977]" />
            <span>Pritanya_M_M_Resume.pdf downloaded</span>
          </motion.div>
        </div>
      )}
    </main>
  );
}
