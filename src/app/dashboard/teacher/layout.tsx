"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/dashboard/teacher", label: "Overview", labelHi: "होम", icon: "🏠" },
  { href: "/dashboard/teacher/students", label: "Students", labelHi: "छात्र", icon: "👥" },
  { href: "/dashboard/teacher/attendance", label: "Attendance", labelHi: "उपस्थिति", icon: "📋" },
  { href: "/dashboard/teacher/fees", label: "Fees", labelHi: "फ़ीस", icon: "💰" },
  { href: "/dashboard/teacher/tests", label: "AI Tests", labelHi: "टेस्ट", icon: "🤖" },
  { href: "/dashboard/teacher/profile", label: "Profile", labelHi: "प्रोफ़ाइल", icon: "👤" },
];

export default function TeacherDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/dashboard/teacher") return pathname === href;
    return pathname.startsWith(href);
  };

  return (
    <div className="min-h-screen bg-offwhite flex">
      {/* Sidebar - Desktop */}
      <aside className="hidden lg:flex flex-col w-64 bg-white border-r border-border fixed inset-y-0 left-0 z-30">
        {/* Logo */}
        <div className="p-4 border-b border-border">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-saffron flex items-center justify-center">
              <span className="text-white text-sm font-bold" style={{ fontFamily: "'Baloo 2', cursive" }}>S</span>
            </div>
            <div>
              <span className="text-sm font-bold text-navy" style={{ fontFamily: "'Baloo 2', cursive" }}>ShikshaOS</span>
              <span className="block text-[9px] text-text-muted -mt-0.5">Teacher Dashboard</span>
            </div>
          </Link>
        </div>

        {/* Nav */}
        <nav className="flex-1 p-3 space-y-1">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                isActive(item.href)
                  ? "bg-saffron/10 text-saffron"
                  : "text-text-secondary hover:bg-gray-50 hover:text-navy"
              }`}
            >
              <span className="text-base">{item.icon}</span>
              <div>
                <span className="block">{item.label}</span>
                <span className="block text-[9px] text-text-muted">{item.labelHi}</span>
              </div>
            </Link>
          ))}
        </nav>

        {/* Plan badge */}
        <div className="p-3 border-t border-border">
          <div className="bg-gradient-to-r from-saffron to-gold p-3 rounded-xl">
            <p className="text-white text-xs font-bold">MUNSHI Plan ✨</p>
            <p className="text-white/80 text-[10px]">Unlimited students + WhatsApp</p>
            <button className="mt-2 bg-white text-saffron text-[10px] font-bold px-3 py-1 rounded-lg hover:bg-gray-50 transition-colors">
              Upgrade to GURU →
            </button>
          </div>
        </div>

        {/* User */}
        <div className="p-3 border-t border-border">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-navy/10 rounded-full flex items-center justify-center text-xs font-bold text-navy">RS</div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold text-navy truncate">Rajesh Sharma Sir</p>
              <p className="text-[10px] text-text-muted">+91 98765xxxxx</p>
            </div>
            <Link href="/" className="text-text-muted hover:text-red-500 text-xs transition-colors" title="Logout">
              ⏻
            </Link>
          </div>
        </div>
      </aside>

      {/* Mobile Header + Bottom Nav */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-30 bg-white border-b border-border px-4 py-3 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-saffron flex items-center justify-center">
            <span className="text-white text-xs font-bold" style={{ fontFamily: "'Baloo 2', cursive" }}>S</span>
          </div>
          <span className="text-sm font-bold text-navy" style={{ fontFamily: "'Baloo 2', cursive" }}>ShikshaOS</span>
        </Link>
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-2 hover:bg-gray-100 rounded-lg"
        >
          <svg className="w-5 h-5 text-navy" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div className="lg:hidden fixed inset-0 z-40">
          <div className="absolute inset-0 bg-black/30" onClick={() => setSidebarOpen(false)} />
          <div className="absolute left-0 top-0 bottom-0 w-64 bg-white shadow-xl p-3 space-y-1">
            <div className="mb-4 pb-3 border-b border-border">
              <p className="text-sm font-bold text-navy" style={{ fontFamily: "'Baloo 2', cursive" }}>ShikshaOS</p>
            </div>
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  isActive(item.href)
                    ? "bg-saffron/10 text-saffron"
                    : "text-text-secondary hover:bg-gray-50"
                }`}
              >
                <span>{item.icon}</span>
                <span>{item.label}</span>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* Mobile bottom nav */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-white border-t border-border px-2 py-1 flex items-center justify-around">
        {navItems.slice(0, 5).map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`flex flex-col items-center py-1.5 px-2 rounded-lg text-[10px] font-medium transition-all ${
              isActive(item.href)
                ? "text-saffron"
                : "text-text-muted"
            }`}
          >
            <span className="text-base mb-0.5">{item.icon}</span>
            <span>{item.label}</span>
          </Link>
        ))}
      </div>

      {/* Main content */}
      <main className="flex-1 lg:ml-64 pt-16 lg:pt-0 pb-20 lg:pb-0">
        <div className="p-4 md:p-6 lg:p-8 max-w-6xl">
          {children}
        </div>
      </main>
    </div>
  );
}
