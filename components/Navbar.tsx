"use client";

import { useState } from "react";
import Image from "next/image";
import {
  FaBars,
  FaXmark,
  FaArrowUpRightFromSquare,
} from "react-icons/fa6";

const navLinks = [
  { label: "Research", href: "#research" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    // #faf7f2 is our paper color (needed here for the /90 transparency)
    <header className="fixed left-0 top-0 z-50 w-full border-b border-[var(--line)] bg-[#faf7f2]/90 px-6 backdrop-blur-xl md:px-16">
      <nav className="mx-auto flex h-[76px] max-w-6xl items-center justify-between">
        {/* Signature */}
        <a href="#home" className="flex flex-col">
          <Image
            src="/image/milan-sig.png"
            alt="Tharindu Milan signature"
            width={210}
            height={100}
            priority
            unoptimized
            className="h-20 w-auto object-contain object-left"
          />
          
        </a>

        {/* Desktop links */}
        <div className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-[var(--muted)] transition hover:text-[var(--ink)]"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Contact button */}
        <a
          href="#contact"
          className="rounded-sm bg-[var(--accent)] px-7 py-3 text-sm font-medium text-[#faf7f2] transition hover:bg-[#244a3f]"
        >
          Get in touch
          
        </a>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className="rounded-md p-2 text-[var(--ink)] transition hover:bg-black/5 lg:hidden"
        >
          {menuOpen ? <FaXmark size={22} /> : <FaBars size={22} />}
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="border-t border-[var(--line)] py-5 lg:hidden">
          <div className="flex flex-col gap-5">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-sm font-medium text-[var(--muted)] transition hover:text-[var(--ink)]"
              >
                {link.label}
              </a>
            ))}

            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-2 text-sm font-semibold text-[var(--accent)]"
            >
              Get in touch
              <FaArrowUpRightFromSquare size={12} />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}