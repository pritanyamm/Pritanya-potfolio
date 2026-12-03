/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from "react";
import {
  X,
  Github,
  ExternalLink,
  CheckCircle2,
  Layers,
  Award,
  ArrowRight,
  Cpu,
  Target,
} from "lucide-react";
import { Project } from "../types";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/65 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[92vh] overflow-y-auto rounded-[28px] bg-[var(--bg-inner)] border border-[var(--border)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Visual Banner */}
        <div className="relative aspect-[16/8] sm:aspect-[16/7] w-full overflow-hidden bg-[#101F18]">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#101F18] via-[#101F18]/55 to-transparent" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close case study"
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/60 text-white hover:bg-[#123D2A] flex items-center justify-center transition cursor-pointer border border-white/20"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="absolute bottom-5 left-6 right-6 space-y-2">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="text-xs font-mono text-[#A3D977]">
                {project.domainTag}
              </span>
              {project.recognition && (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-gradient-to-r from-[#123D2A] to-[#1d563c] border border-[#D4AF37]/70 text-[#F5D061] text-xs font-mono font-bold shadow-md">
                  <Award className="w-3.5 h-3.5 text-[#F5D061]" />
                  <span>{project.recognition.badgeText}</span>
                </span>
              )}
            </div>
            <h3
              id="project-modal-title"
              className="font-display font-bold text-xl sm:text-3xl text-white leading-snug"
            >
              {project.title}
            </h3>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 sm:p-8 space-y-7">
          {/* Dedicated Recognition Banner if funded */}
          {project.recognition && (
            <div className="rounded-2xl p-4 sm:p-5 bg-gradient-to-r from-[#123D2A] via-[#154831] to-[#123D2A] border border-[#D4AF37]/55 text-white flex flex-col sm:flex-row sm:items-center gap-4 shadow-md">
              <div className="w-10 h-10 rounded-xl bg-[#D4AF37]/15 border border-[#D4AF37]/45 flex items-center justify-center shrink-0">
                <Award className="w-5 h-5 text-[#F5D061]" />
              </div>
              <div className="space-y-1">
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#F5D061] block">
                  Recognition
                </span>
                <p className="text-xs sm:text-sm text-white/95 leading-relaxed">
                  {project.recognition.description}
                </p>
              </div>
            </div>
          )}

          {/* Overview */}
          <div className="space-y-1.5">
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#198754] dark:text-[#A3D977] block">
              Overview
            </span>
            <p className="text-sm sm:text-base text-[var(--text)] leading-relaxed">
              {project.overview}
            </p>
          </div>

          {/* Concise Key Contributions (when compactFeatured) */}
          {project.compactFeatured && (
            <div className="p-5 rounded-2xl bg-[var(--bg-subtle)]/55 border border-[var(--border)] space-y-3">
              <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#123D2A] dark:text-[#A3D977] block">
                Key Contributions
              </span>
              <ul className="space-y-2">
                {project.contributions.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-xs sm:text-sm text-[var(--text)] leading-relaxed"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#198754] dark:text-[#A3D977] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Problem Statement & Objective */}
          {project.problemStatement && project.objective && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-[var(--bg-subtle)]/75 border border-[var(--border)] space-y-1.5">
                <span className="text-xs font-mono font-semibold text-[#123D2A] dark:text-[#A3D977] block">
                  Problem Statement
                </span>
                <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                  {project.problemStatement}
                </p>
              </div>
              <div className="p-5 rounded-2xl bg-[var(--bg-subtle)]/75 border border-[var(--border)] space-y-1.5">
                <span className="text-xs font-mono font-semibold text-[#123D2A] dark:text-[#A3D977] flex items-center gap-1.5">
                  <Target className="w-3.5 h-3.5" />
                  <span>Project Objective</span>
                </span>
                <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed">
                  {project.objective}
                </p>
              </div>
            </div>
          )}

          {/* Workflow / Architecture Pipeline */}
          {project.workflowSteps && project.workflowSteps.length > 0 && (
            <div className="p-5 rounded-2xl bg-[var(--bg)] border border-[var(--border)] space-y-3">
              <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#198754] dark:text-[#A3D977] block">
                System Architecture &amp; Technical Workflow
              </span>
              <div className="flex flex-wrap items-center gap-2">
                {project.workflowSteps.map((step, i) => (
                  <React.Fragment key={step}>
                    <div className="px-3 py-2 rounded-xl bg-[var(--bg-inner)] border border-[var(--border)] text-xs font-mono text-[var(--text)] flex items-center gap-2">
                      <span className="text-[10px] font-bold text-[#198754] dark:text-[#A3D977] tabular-nums">
                        0{i + 1}
                      </span>
                      <span>{step}</span>
                    </div>
                    {i < project.workflowSteps!.length - 1 && (
                      <ArrowRight className="w-3.5 h-3.5 text-[#198754] dark:text-[#A3D977] shrink-0" />
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>
          )}

          {/* Technical Implementation Sections */}
          {project.technicalImplementation && project.technicalImplementation.length > 0 && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-xs font-mono font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                <Cpu className="w-4 h-4 text-[#198754] dark:text-[#A3D977]" />
                <span>Technical Implementation</span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {project.technicalImplementation.map((section) => (
                  <div
                    key={section.title}
                    className="p-4.5 rounded-2xl bg-[var(--bg-subtle)]/50 border border-[var(--border)] space-y-2.5"
                  >
                    <h4 className="font-display font-bold text-sm text-[#123D2A] dark:text-[#A3D977]">
                      {section.title}
                    </h4>
                    <ul className="space-y-1.5">
                      {section.points.map((pt) => (
                        <li
                          key={pt}
                          className="flex items-start gap-2 text-xs text-[var(--text)] leading-relaxed"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#198754] dark:text-[#A3D977] shrink-0 mt-0.5" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* My Contribution + Key Features */}
          {(project.myContribution || (project.keyFeatures && project.keyFeatures.length > 0)) && (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
              {project.myContribution && (
                <div className="md:col-span-5 p-5 rounded-2xl bg-[#123D2A]/6 dark:bg-[#A3D977]/8 border border-[#198754]/25 space-y-2">
                  <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#123D2A] dark:text-[#A3D977] block">
                    My Contribution
                  </span>
                  <p className="text-xs sm:text-sm text-[var(--text)] leading-relaxed">
                    {project.myContribution}
                  </p>
                </div>
              )}
              {project.keyFeatures && project.keyFeatures.length > 0 && (
                <div className="md:col-span-7 p-5 rounded-2xl bg-[var(--bg-subtle)]/55 border border-[var(--border)] space-y-2.5">
                  <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[var(--text-muted)] block">
                    Key Features
                  </span>
                  <ul className="grid grid-cols-1 gap-1.5">
                    {project.keyFeatures.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-start gap-2 text-xs sm:text-sm text-[var(--text)] leading-snug"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#198754] dark:text-[#A3D977] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {/* Technology Stack */}
          <div className="space-y-2.5 pt-2 border-t border-[var(--border)]">
            <div className="flex items-center gap-1.5 text-xs font-mono font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              <Layers className="w-3.5 h-3.5" />
              <span>Key Technologies</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="text-xs font-mono px-3 py-1 rounded-lg bg-[var(--bg-subtle)] text-[#123D2A] dark:text-[#A3D977] border border-[var(--border)]"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#123D2A] text-white hover:bg-[#198754] dark:bg-[#A3D977] dark:text-[#101F18] dark:hover:bg-[#b8e592] text-xs sm:text-sm font-semibold transition"
              >
                <Github className="w-4 h-4" />
                <span>View on GitHub</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
            {project.liveDemoUrl && (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[var(--border)] text-[var(--text)] hover:border-[#198754] text-xs sm:text-sm font-semibold transition"
              >
                <span>Live Demo</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
