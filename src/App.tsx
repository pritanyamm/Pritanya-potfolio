/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from "react";
import { Header } from "./components/Header";
import { HomeGrid } from "./components/HomeGrid";
import { LightThemeBackdrop } from "./components/LightThemeBackdrop";
import { FloatingChatbot } from "./components/FloatingChatbot";
import { PROFILE } from "./data";

interface StarItem {
  id: number;
  top: string;
  left: string;
  size: string;
  delay: string;
  duration: string;
}

const TRACKED_SECTIONS = [
  "hero",
  "about",
  "skills",
  "projects",
  "experience",
  "education",
  "contact",
];

export default function App() {
  const [activeSection, setActiveSection] = useState<string>("about");
  const [stars, setStars] = useState<StarItem[]>([]);

  useEffect(() => {
    const starList: StarItem[] = [];
    for (let i = 0; i < 24; i++) {
      starList.push({
        id: i,
        top: `${Math.random() * 100}%`,
        left: `${Math.random() * 100}%`,
        size: `${Math.random() * 2 + 1.5}px`,
        delay: `${Math.random() * 5}s`,
        duration: `${Math.random() * 4 + 3}s`,
      });
    }
    setStars(starList);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY + 140;
      let current = "about";
      for (const id of TRACKED_SECTIONS) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollY) {
          current = id;
        }
      }
      setActiveSection(current === "hero" ? "about" : current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavigateSection = useCallback((sectionId: string) => {
    if (sectionId === "hero") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      setActiveSection(sectionId);
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col relative selection:bg-[#A3D977]/40 selection:text-[#123D2A] transition-colors duration-300">
      {/* Subtle Ambient Points for Dark Mode */}
      <div className="stars-container pointer-events-none opacity-0 dark:opacity-100 transition-opacity duration-500">
        {stars.map((star) => (
          <div
            key={star.id}
            className="star"
            style={{
              top: star.top,
              left: star.left,
              width: star.size,
              height: star.size,
              animationDelay: star.delay,
              animationDuration: star.duration,
            }}
          />
        ))}
      </div>

      <LightThemeBackdrop />

      {/* Sticky Navigation Header */}
      <Header
        activeSection={activeSection}
        onNavigateSection={handleNavigateSection}
      />

      {/* Main Portfolio Content */}
      <div className="flex-1 pb-16 wipe-reveal">
        <HomeGrid onScrollToSection={handleNavigateSection} />
      </div>

      {/* Footer */}
      <footer className="py-6 px-4 sm:px-6 border-t border-[var(--border)] bg-[var(--bg-inner)]/60 backdrop-blur-sm relative z-20">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono text-[var(--text-muted)] text-center sm:text-left">
          <div>
            © {new Date().getFullYear()} {PROFILE.displayName} · AI &amp; Data Science Portfolio
          </div>
          <div className="flex items-center gap-3">
            <a
              href={`mailto:${PROFILE.email}`}
              className="hover:text-[#123D2A] dark:hover:text-[#A3D977] transition"
            >
              Email
            </a>
            <span aria-hidden="true">/</span>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#123D2A] dark:hover:text-[#A3D977] transition"
            >
              LinkedIn
            </a>
            <span aria-hidden="true">/</span>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#123D2A] dark:hover:text-[#A3D977] transition"
            >
              GitHub
            </a>
          </div>
        </div>
      </footer>

      <FloatingChatbot />
    </div>
  );
}
