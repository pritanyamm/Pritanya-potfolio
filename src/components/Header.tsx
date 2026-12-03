/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from "react";
import { Sun, Moon, Menu, X } from "lucide-react";

interface HeaderProps {
  activeSection: string;
  onNavigateSection: (sectionId: string) => void;
}

const NAV_ITEMS = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

export function Header({ activeSection, onNavigateSection }: HeaderProps) {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const initialTheme =
      (document.documentElement.getAttribute("data-theme") as "light" | "dark") ||
      "light";
    setTheme(initialTheme);
    document.documentElement.classList.toggle("dark", initialTheme === "dark");
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "light" ? "dark" : "light";
    setTheme(nextTheme);
    document.documentElement.setAttribute("data-theme", nextTheme);
    document.documentElement.classList.toggle("dark", nextTheme === "dark");
  };

  const handleNavClick = (id: string) => {
    onNavigateSection(id);
    setIsMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-[var(--bg)]/88 backdrop-blur-xl border-b border-[var(--border)] px-4 sm:px-6 py-3 transition-colors duration-300">
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNavClick("hero")}
          className="font-display font-bold text-sm sm:text-base tracking-tight text-[#123D2A] dark:text-[#A3D977] whitespace-nowrap shrink-0 cursor-pointer hover:opacity-80 transition-opacity"
        >
          Pritanya M M
        </button>

        {/* Zone 2: Clean Single-Line Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-1 lg:gap-2 bg-[var(--bg-inner)]/70 px-2 py-1 rounded-full border border-[var(--border)]"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap shrink-0 transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "bg-[#123D2A] text-white dark:bg-[#A3D977] dark:text-[#101F18] shadow-sm"
                    : "text-[var(--text-muted)] hover:text-[#123D2A] dark:hover:text-[#A3D977] hover:bg-[#198754]/8"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Theme Switch + Mobile Menu Button */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle color theme"
            className="relative flex items-center justify-between w-14 h-7 p-1 rounded-full bg-[var(--bg-inner)] border border-[var(--border)] hover:border-[#198754] transition-all cursor-pointer overflow-hidden group shadow-inner shrink-0"
          >
            <div
              className={`absolute top-0.5 bottom-0.5 w-6 rounded-full bg-[#123D2A] dark:bg-[#A3D977] flex items-center justify-center transition-all duration-300 shadow-sm ${
                theme === "light" ? "left-0.5 translate-x-0" : "left-full -translate-x-6.5"
              }`}
            >
              {theme === "light" ? (
                <Sun className="w-3.5 h-3.5 text-white" />
              ) : (
                <Moon className="w-3.5 h-3.5 text-[#101F18]" />
              )}
            </div>
            <span className="w-full flex justify-between px-1.5 text-[var(--text-muted)] pointer-events-none">
              <Sun className="w-3 h-3" />
              <Moon className="w-3 h-3" />
            </span>
          </button>

          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-xl border border-[var(--border)] bg-[var(--bg-inner)] text-[var(--text)] hover:border-[#198754] transition cursor-pointer"
            aria-label="Toggle Navigation Menu"
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {isMenuOpen && (
        <nav
          aria-label="Mobile Navigation"
          className="md:hidden mt-3 pt-3 pb-2 border-t border-[var(--border)] flex flex-col gap-1"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`w-full text-left px-3.5 py-2.5 rounded-xl text-sm font-medium transition cursor-pointer ${
                  isActive
                    ? "bg-[#123D2A] text-white dark:bg-[#A3D977] dark:text-[#101F18]"
                    : "text-[var(--text-muted)] hover:text-[var(--text)] hover:bg-[var(--bg-subtle)]"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      )}
    </header>
  );
}
