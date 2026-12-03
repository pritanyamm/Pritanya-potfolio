/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import {
  Send,
  Mail,
  Phone,
  Github,
  Linkedin,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
} from "lucide-react";
import { PROFILE } from "../data";

interface ContactStatus {
  kind: "delivered" | "unconfigured" | "error";
  message: string;
  referenceId?: string;
  mailtoHref?: string;
}

export function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState<ContactStatus | null>(null);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const name = formData.name.trim();
    const email = formData.email.trim();
    const message = formData.message.trim();

    if (!name || !email || !message) {
      setStatus({
        kind: "error",
        message: "Please complete your name, email address, and message.",
      });
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus({
        kind: "error",
        message: "Please enter a valid email address.",
      });
      return;
    }

    setIsSending(true);
    setStatus(null);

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
        throw new Error(data.error || "Unable to submit inquiry.");
      }

      if (data.delivered) {
        setStatus({
          kind: "delivered",
          message: data.message,
        });
        setFormData({ name: "", email: "", message: "" });
      } else {
        setStatus({
          kind: "unconfigured",
          message: data.message,
          referenceId: data.referenceId,
          mailtoHref,
        });
      }
    } catch (err: unknown) {
      setStatus({
        kind: "error",
        message:
          err instanceof Error
            ? err.message
            : `Unable to submit right now. Please email ${PROFILE.email} directly.`,
        mailtoHref,
      });
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-10 space-y-8">
      <div className="space-y-2.5">
        <h2 className="font-display font-bold text-3xl tracking-tight text-[var(--text)]">
          Have an Idea? Let&apos;s Build Something Meaningful.
        </h2>
        <p className="text-[var(--text-muted)] text-sm max-w-2xl leading-relaxed">
          Open to AI/ML, Data Science, Data Analyst, and Software Development opportunities.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        <div className="md:col-span-5 space-y-3.5">
          <a
            href={`mailto:${PROFILE.email}`}
            className="bento-card rounded-2xl p-4.5 flex items-center gap-4 block"
          >
            <div className="p-3 rounded-xl bg-[#198754]/12 text-[#198754] dark:text-[#A3D977]">
              <Mail className="w-5 h-5" />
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
            className="bento-card rounded-2xl p-4.5 flex items-center gap-4 block"
          >
            <div className="p-3 rounded-xl bg-[#198754]/12 text-[#198754] dark:text-[#A3D977]">
              <Phone className="w-5 h-5" />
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

          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="bento-card rounded-2xl p-4.5 flex items-center gap-4 block"
          >
            <div className="p-3 rounded-xl bg-[#198754]/12 text-[#198754] dark:text-[#A3D977]">
              <Linkedin className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <span className="text-[11px] font-mono text-[var(--text-muted)] block">
                LinkedIn
              </span>
              <span className="text-sm font-semibold text-[var(--text)] break-all">
                {PROFILE.linkedinDisplay}
              </span>
            </div>
          </a>

          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="bento-card rounded-2xl p-4.5 flex items-center gap-4 block"
          >
            <div className="p-3 rounded-xl bg-[#198754]/12 text-[#198754] dark:text-[#A3D977]">
              <Github className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <span className="text-[11px] font-mono text-[var(--text-muted)] block">
                GitHub
              </span>
              <span className="text-sm font-semibold text-[var(--text)] break-all">
                {PROFILE.githubDisplay}
              </span>
            </div>
          </a>
        </div>

        <div className="md:col-span-7 bento-card rounded-3xl p-6 sm:p-7 space-y-5">
          <h3 className="font-display font-semibold text-lg text-[var(--text)]">
            Send a Message
          </h3>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label
                  htmlFor="contact-page-name"
                  className="text-xs font-medium text-[var(--text-muted)] block"
                >
                  Name
                </label>
                <input
                  id="contact-page-name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Your name"
                  required
                  className="w-full bg-[var(--bg)] border border-[var(--border)] px-3.5 py-2.5 rounded-xl text-sm text-[var(--text)] focus:outline-none focus:border-[#198754]"
                />
              </div>

              <div className="space-y-1.5">
                <label
                  htmlFor="contact-page-email"
                  className="text-xs font-medium text-[var(--text-muted)] block"
                >
                  Email
                </label>
                <input
                  id="contact-page-email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="you@example.com"
                  required
                  className="w-full bg-[var(--bg)] border border-[var(--border)] px-3.5 py-2.5 rounded-xl text-sm text-[var(--text)] focus:outline-none focus:border-[#198754]"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="contact-page-message"
                className="text-xs font-medium text-[var(--text-muted)] block"
              >
                Message
              </label>
              <textarea
                id="contact-page-message"
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                rows={4}
                placeholder="Tell me about the role, project, or collaboration..."
                required
                className="w-full bg-[var(--bg)] border border-[var(--border)] px-3.5 py-3 rounded-xl text-sm text-[var(--text)] focus:outline-none focus:border-[#198754] resize-none"
              />
            </div>

            {status && (
              <div
                className={`p-3.5 rounded-xl border text-xs leading-relaxed space-y-2 ${
                  status.kind === "delivered"
                    ? "bg-[#198754]/10 border-[#198754]/30 text-[#123D2A] dark:text-[#A3D977]"
                    : status.kind === "unconfigured"
                    ? "bg-amber-500/10 border-amber-500/30 text-[var(--text)]"
                    : "bg-rose-500/10 border-rose-500/30 text-rose-700 dark:text-rose-300"
                }`}
              >
                <div className="flex items-start gap-2">
                  {status.kind === "delivered" ? (
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-[#198754]" />
                  ) : (
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  )}
                  <div>
                    <p>{status.message}</p>
                    {status.referenceId && (
                      <p className="font-mono text-[11px] opacity-80 mt-1">
                        Logged reference: {status.referenceId}
                      </p>
                    )}
                  </div>
                </div>
                {status.mailtoHref && (
                  <a
                    href={status.mailtoHref}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#123D2A] text-white dark:bg-[#A3D977] dark:text-[#101F18] font-semibold transition"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>Open Email Client to Send</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            )}

            <button
              type="submit"
              disabled={isSending}
              className="w-full inline-flex items-center justify-center gap-2 py-3 px-5 rounded-xl bg-[#123D2A] text-white hover:bg-[#198754] dark:bg-[#A3D977] dark:text-[#101F18] text-sm font-semibold transition cursor-pointer disabled:opacity-50"
            >
              <span>{isSending ? "Sending..." : "Send Message"}</span>
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
