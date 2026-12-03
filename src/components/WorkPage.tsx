/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { Briefcase, Award, Calendar, CheckCircle2 } from "lucide-react";
import { EXPERIENCE_ENTRIES, LEADERSHIP_ENTRIES } from "../data";

export function WorkPage() {
  const allEntries = [...EXPERIENCE_ENTRIES, ...LEADERSHIP_ENTRIES];

  return (
    <div className="max-w-5xl mx-auto px-4 py-10 space-y-8">
      <div className="space-y-3">
        <h2 className="font-display font-bold text-3xl tracking-tight text-[var(--text)]">
          Experience &amp; Leadership
        </h2>
        <p className="text-[var(--text-muted)] text-sm max-w-2xl leading-relaxed">
          Practical full-stack engineering internship experience and student chapter leadership.
        </p>
      </div>

      <div className="space-y-6">
        {allEntries.map((entry) => (
          <div
            key={`${entry.organization}-${entry.role}`}
            className="bento-card rounded-3xl p-6 sm:p-8 space-y-5"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-mono text-[#198754] dark:text-[#A3D977]">
                {entry.category === "internship" ? (
                  <Briefcase className="w-4 h-4" />
                ) : (
                  <Award className="w-4 h-4" />
                )}
                <span className="font-semibold uppercase tracking-wider">
                  {entry.category}
                </span>
              </div>
              {entry.period && (
                <span className="text-xs font-mono text-[var(--text-muted)] flex items-center gap-1.5 tabular-nums">
                  <Calendar className="w-3.5 h-3.5" />
                  {entry.period}
                </span>
              )}
            </div>

            <div>
              <p className="text-xs font-mono font-semibold text-[#198754] dark:text-[#A3D977] uppercase tracking-wider">
                {entry.organization}
              </p>
              <h3 className="font-display font-bold text-xl sm:text-2xl text-[var(--text)] mt-1">
                {entry.role}
              </h3>
              {entry.productName && (
                <p className="text-xs font-mono text-[var(--text-muted)] mt-1">
                  Product: {entry.productName}
                </p>
              )}
              <p className="text-sm text-[var(--text-muted)] mt-2 leading-relaxed">
                {entry.description}
              </p>
              {entry.techStack && entry.techStack.length > 0 && (
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {entry.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="text-xs font-mono px-2.5 py-1 rounded-lg bg-[var(--bg-subtle)] text-[#123D2A] dark:text-[#A3D977] border border-[var(--border)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {entry.modules && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
                {entry.modules.map((mod) => (
                  <div
                    key={mod.title}
                    className="p-4 rounded-2xl bg-[var(--bg-subtle)]/70 border border-[var(--border)] space-y-1.5"
                  >
                    <span className="text-[11px] font-mono text-[#198754] dark:text-[#A3D977] block">
                      {mod.code}
                    </span>
                    <h4 className="font-display font-bold text-sm text-[var(--text)]">
                      {mod.title}
                    </h4>
                    <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                      {mod.description}
                    </p>
                  </div>
                ))}
              </div>
            )}

            <ul className="space-y-2 pt-2 border-t border-[var(--border)]">
              {entry.responsibilities.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-[var(--text)]"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#198754] dark:text-[#A3D977] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
