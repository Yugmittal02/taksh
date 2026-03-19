"use client";

import { useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-18">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-saffron flex items-center justify-center">
              <span className="text-white text-lg font-bold" style={{ fontFamily: "'Baloo 2', cursive" }}>S</span>
            </div>
            <div>
              <span className="text-lg font-bold text-navy" style={{ fontFamily: "'Baloo 2', cursive" }}>
                ShikshaOS
              </span>
              <span className="hidden sm:block text-[10px] text-text-secondary -mt-1">
                Apna Coaching, Ab Digital
              </span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6">
            <a href="#features" className="text-sm text-text-secondary hover:text-navy transition-colors font-medium">
              Features
            </a>
            <a href="#pricing" className="text-sm text-text-secondary hover:text-navy transition-colors font-medium">
              Pricing
            </a>
            <a href="#marketplace" className="text-sm text-text-secondary hover:text-navy transition-colors font-medium">
              Find Tutors
            </a>
            <a href="#faq" className="text-sm text-text-secondary hover:text-navy transition-colors font-medium">
              FAQ
            </a>
          </div>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/auth/login"
              className="btn-outline px-4 py-2 text-sm"
            >
              Login
            </Link>
            <Link
              href="/auth/login?role=teacher"
              className="btn-saffron px-4 py-2 text-sm"
            >
              Free Shuru Karo 🚀
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            aria-label="Menu"
          >
            <svg className="w-6 h-6 text-navy" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-border pb-4">
            <div className="flex flex-col gap-2 pt-3">
              <a href="#features" className="px-3 py-2 text-sm text-text-secondary hover:text-navy hover:bg-gray-50 rounded-lg transition-colors font-medium" onClick={() => setMobileMenuOpen(false)}>
                Features
              </a>
              <a href="#pricing" className="px-3 py-2 text-sm text-text-secondary hover:text-navy hover:bg-gray-50 rounded-lg transition-colors font-medium" onClick={() => setMobileMenuOpen(false)}>
                Pricing
              </a>
              <a href="#marketplace" className="px-3 py-2 text-sm text-text-secondary hover:text-navy hover:bg-gray-50 rounded-lg transition-colors font-medium" onClick={() => setMobileMenuOpen(false)}>
                Find Tutors
              </a>
              <a href="#faq" className="px-3 py-2 text-sm text-text-secondary hover:text-navy hover:bg-gray-50 rounded-lg transition-colors font-medium" onClick={() => setMobileMenuOpen(false)}>
                FAQ
              </a>
              <div className="flex flex-col gap-2 pt-2 px-3">
                <Link href="/auth/login" className="btn-outline px-4 py-2.5 text-sm w-full text-center" onClick={() => setMobileMenuOpen(false)}>
                  Login
                </Link>
                <Link href="/auth/login?role=teacher" className="btn-saffron px-4 py-2.5 text-sm w-full text-center" onClick={() => setMobileMenuOpen(false)}>
                  Free Shuru Karo 🚀
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
