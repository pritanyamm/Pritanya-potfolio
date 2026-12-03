/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Github, ExternalLink, CheckCircle2, Award, ArrowUpRight } from "lucide-react";
import { FEATURED_PROJECTS } from "../data";
import { Project } from "../types";
import { ProjectModal } from "./ProjectModal";

export function ProjectsPage() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <div className="max-w-5xl mx-auto px-4 py-10 space-y-10">
      <div className="space-y-3">
        <h2 className="font-display font-bold text-3xl tracking-tight text-[var(--text)]">
          Featured Engineering Case Studies
        </h2>
        <p className="text-[var(--text-muted)] text-sm max-w-2xl leading-relaxed">
          Detailed AI, Machine Learning, Data Analytics, IoT, and XR systems built by Pritanya M M.
        </p>
      </div>

      <div className="space-y-8">
        {FEATURED_PROJECTS.map((proj) => (
          <article
            key={proj.id}
            className="bento-card rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-12"
          >
            <div className="lg:col-span-5 relative aspect-[4/3] lg:aspect-auto lg:h-full bg-[#101F18] overflow-hidden">
              <img
                src={proj.image}
                alt={proj.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="lg:col-span-7 p-6 sm:p-8 space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#198754] dark:text-[#A3D977]">
                  <span>{proj.domainTag}</span>
                  {proj.recognition && (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#123D2A] border border-[#D4AF37]/60 text-[#F5D061] font-bold">
                      <Award className="w-3.5 h-3.5" />
                      {proj.recognition.badgeText}
                    </span>
                  )}
                </div>

                <h3 className="font-display font-bold text-xl sm:text-2xl text-[var(--text)]">
                  {proj.title}
                </h3>

                <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                  {proj.overview}
                </p>

                <ul className="space-y-1.5 pt-1">
                  {proj.contributions.map((c) => (
                    <li
                      key={c}
                      className="flex items-start gap-2 text-xs sm:text-sm text-[var(--text)]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#198754] dark:text-[#A3D977] shrink-0 mt-0.5" />
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-4 pt-3 border-t border-[var(--border)]">
                <div className="flex flex-wrap gap-1.5">
                  {proj.tech.map((t) => (
                    <span
                      key={t}
                      className="text-xs font-mono px-2.5 py-1 rounded-lg bg-[var(--bg-subtle)] text-[#123D2A] dark:text-[#A3D977] border border-[var(--border)]"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(proj)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#123D2A] text-white hover:bg-[#198754] dark:bg-[#A3D977] dark:text-[#101F18] text-xs font-semibold transition cursor-pointer"
                  >
                    <span>View Full Details</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                  {proj.githubUrl && (
                    <a
                      href={proj.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[var(--border)] hover:border-[#198754] text-xs font-semibold text-[var(--text)] transition"
                    >
                      <Github className="w-3.5 h-3.5" />
                      <span>GitHub</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
