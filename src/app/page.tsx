"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFAB from "@/components/WhatsAppFAB";

/* ==============================
   SECTION: HERO
   ============================== */
function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-offwhite pt-24 pb-12 md:pt-32 md:pb-20">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-saffron/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-gold/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          {/* Left content */}
          <div className="text-center lg:text-left">
            {/* Trust badge */}
            <div className="inline-flex items-center gap-2 bg-gold/10 border border-gold/30 rounded-full px-4 py-1.5 mb-6">
              <span className="text-sm">🎓</span>
              <span className="text-xs font-semibold text-navy">
                Bharatpur ke 50+ Teachers ka Bharosa
              </span>
            </div>

            <h1
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-navy leading-tight mb-4"
              style={{ fontFamily: "'Baloo 2', cursive" }}
            >
              Apni Coaching Ka{" "}
              <span className="gradient-text">Digital Munshi</span>
            </h1>

            <p className="text-lg sm:text-xl text-text-secondary mb-2 max-w-lg mx-auto lg:mx-0">
              Attendance, Fees, Tests — Sab Kuch Ek Jagah
            </p>
            <p className="text-sm text-text-muted mb-8 max-w-md mx-auto lg:mx-0">
              अब कॉपी-पेन में टाइम बर्बाद मत करो। सब कुछ अपने फ़ोन से manage करो।
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start mb-8">
              <Link
                href="/auth/login?role=teacher"
                className="btn-saffron px-6 py-3.5 text-base font-bold shadow-lg hover:shadow-xl"
              >
                Teacher Hoon — Free Shuru Karo
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
              <Link
                href="/auth/login?role=student"
                className="btn-outline px-6 py-3.5 text-base font-bold"
              >
                Student Hoon — Tutor Dhundo
              </Link>
            </div>

            {/* Stats mini */}
            <div className="flex items-center gap-6 justify-center lg:justify-start text-sm text-text-secondary">
              <div className="flex items-center gap-1.5">
                <span className="text-saffron font-bold text-lg">50+</span>
                <span>Teachers</span>
              </div>
              <div className="w-px h-5 bg-border" />
              <div className="flex items-center gap-1.5">
                <span className="text-saffron font-bold text-lg">1,200+</span>
                <span>Students</span>
              </div>
              <div className="w-px h-5 bg-border" />
              <div className="flex items-center gap-1.5">
                <span className="text-saffron font-bold text-lg">98%</span>
                <span>Fee Collection</span>
              </div>
            </div>
          </div>

          {/* Right: Phone mockup */}
          <div className="flex justify-center lg:justify-end">
            <div className="animate-float">
              <div className="relative w-[280px] sm:w-[300px] h-[560px] sm:h-[600px] bg-navy rounded-[40px] p-3 shadow-2xl">
                <div className="w-full h-full bg-white rounded-[32px] overflow-hidden relative">
                  {/* Status bar */}
                  <div className="bg-navy text-white px-5 py-2 flex items-center justify-between text-[10px]">
                    <span>9:41</span>
                    <div className="flex items-center gap-1">
                      <div className="w-4 h-2 border border-white/60 rounded-sm">
                        <div className="w-2/3 h-full bg-whatsapp rounded-sm" />
                      </div>
                    </div>
                  </div>

                  {/* App header */}
                  <div className="bg-saffron px-4 py-3">
                    <p className="text-white text-xs font-medium">ShikshaOS</p>
                    <p className="text-white/80 text-[10px]">
                      Today&apos;s Attendance
                    </p>
                  </div>

                  {/* Attendance list */}
                  <div className="px-3 py-2 space-y-2">
                    {[
                      { name: "Rahul Sharma", status: "present" },
                      { name: "Priya Gupta", status: "present" },
                      { name: "Amit Kumar", status: "absent" },
                      { name: "Neha Jain", status: "present" },
                      { name: "Vikash Singh", status: "present" },
                      { name: "Pooja Yadav", status: "late" },
                      { name: "Ravi Verma", status: "present" },
                    ].map((s, i) => (
                      <div
                        key={i}
                        className="flex items-center justify-between px-3 py-2 bg-gray-50 rounded-xl"
                      >
                        <div className="flex items-center gap-2">
                          <div className="w-7 h-7 rounded-full bg-navy/10 flex items-center justify-center text-[10px] font-bold text-navy">
                            {s.name[0]}
                          </div>
                          <span className="text-[11px] font-medium text-navy">
                            {s.name}
                          </span>
                        </div>
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                            s.status === "present"
                              ? "bg-green-100 text-green-700"
                              : s.status === "absent"
                              ? "bg-red-100 text-red-600"
                              : "bg-amber-100 text-amber-700"
                          }`}
                        >
                          {s.status === "present"
                            ? "✓ P"
                            : s.status === "absent"
                            ? "✗ A"
                            : "⏱ L"}
                        </span>
                      </div>
                    ))}
                  </div>

                  {/* Bottom nav */}
                  <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-2 py-2 flex items-center justify-around">
                    {["🏠", "📋", "💰", "📊"].map((icon, i) => (
                      <div
                        key={i}
                        className={`w-10 h-8 rounded-lg flex items-center justify-center text-sm ${
                          i === 0 ? "bg-saffron/10" : ""
                        }`}
                      >
                        {icon}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ==============================
   SECTION: PROBLEM
   ============================== */
function ProblemSection() {
  const problems = [
    {
      emoji: "💰",
      title: "Fees yaad karna padta hai?",
      titleHi: "हर महीने fees का हिसाब-किताब",
      desc: "Manual collection mein fees miss hoti rehti hai. Parents se baar-baar maangna awkward hai.",
    },
    {
      emoji: "📝",
      title: "Test banane mein ghante lagte hain?",
      titleHi: "हर बार test बनाना time-consuming",
      desc: "Question paper banana, type karna, print karna — itna time kahan hai coaching mein?",
    },
    {
      emoji: "📞",
      title: "Parents ko kaise batayein?",
      titleHi: "Parents को updates कैसे दें?",
      desc: "Attendance, performance, fees — parents ko ek-ek cheez separately batani padti hai.",
    },
    {
      emoji: "🔍",
      title: "Students kaise dhundte hain aapko?",
      titleHi: "नए students कहाँ से आएंगे?",
      desc: "Mouth-to-mouth ke alawa koi discovery nahi. Online presence zero hai.",
    },
  ];

  return (
    <section className="section-padding bg-white" id="problems">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-block bg-red-50 text-red-600 text-xs font-semibold px-3 py-1 rounded-full mb-3">
            😤 Problem
          </span>
          <h2
            className="text-3xl sm:text-4xl font-bold text-navy mb-2"
            style={{ fontFamily: "'Baloo 2', cursive" }}
          >
            Kya Ye Aapki Problem Hai?
          </h2>
          <p className="text-text-secondary max-w-lg mx-auto">
            क्या ये आपकी भी problem है?
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {problems.map((p, i) => (
            <div
              key={i}
              className="card card-hover p-6 text-center group cursor-default"
            >
              <div className="w-14 h-14 bg-red-50 rounded-2xl flex items-center justify-center text-2xl mx-auto mb-4 group-hover:scale-110 transition-transform">
                {p.emoji}
              </div>
              <h3
                className="text-base font-bold text-navy mb-1"
                style={{ fontFamily: "'Baloo 2', cursive" }}
              >
                {p.title}
              </h3>
              <p className="text-xs text-text-muted mb-2">{p.titleHi}</p>
              <p className="text-sm text-text-secondary leading-relaxed">
                {p.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ==============================
   SECTION: SOLUTION / FEATURES
   ============================== */
function SolutionSection() {
  const teacherFeatures = [
    {
      emoji: "📋",
      title: "Auto Attendance",
      titleHi: "QR + Manual दोनों",
      desc: "One-click attendance marking. QR code se bhi, manual se bhi. Offline bhi chalta hai!",
    },
    {
      emoji: "🤖",
      title: "AI Test Generator",
      titleHi: "RBSE / CBSE ready",
      desc: "Subject, chapter, difficulty choose karo — AI 30 second mein poora test bana dega.",
    },
    {
      emoji: "📱",
      title: "WhatsApp Fee Reminder",
      titleHi: "Automatic bhejo",
      desc: "Ek click mein parent ko WhatsApp pe fee reminder. No more awkward conversations!",
    },
  ];

  const studentFeatures = [
    {
      emoji: "🔍",
      title: "Find Verified Tutors Near You",
      titleHi: "भरोसेमंद tutor खोजें",
      desc: "Apne area ke top-rated teachers dhundo. Verified profiles, genuine reviews.",
    },
    {
      emoji: "💡",
      title: "AI Doubt Solver (24/7)",
      titleHi: "कभी भी doubt पूछो",
      desc: "Hindi mein apna doubt type karo, AI turant samjha dega. Handwriting photo bhi bhej sakte ho!",
    },
    {
      emoji: "📚",
      title: "Access Secure Notes",
      titleHi: "Teacher ke notes access करो",
      desc: "Teacher ne jo bhi notes diye — sab ek jagah. Watermarked, secure, aur searchable.",
    },
  ];

  return (
    <section className="section-padding bg-offwhite" id="features">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-block bg-saffron/10 text-saffron text-xs font-semibold px-3 py-1 rounded-full mb-3">
            ✨ Solution
          </span>
          <h2
            className="text-3xl sm:text-4xl font-bold text-navy mb-2"
            style={{ fontFamily: "'Baloo 2', cursive" }}
          >
            Sab Kuch Ek Jagah, Bilkul Simple
          </h2>
          <p className="text-text-secondary max-w-lg mx-auto">
            सब कुछ एक जगह, बिल्कुल सिंपल
          </p>
        </div>

        {/* Teacher features */}
        <div className="mb-12">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-8 h-8 bg-saffron rounded-lg flex items-center justify-center">
              <span className="text-white text-sm">👨‍🏫</span>
            </div>
            <h3
              className="text-xl font-bold text-navy"
              style={{ fontFamily: "'Baloo 2', cursive" }}
            >
              Teachers Ke Liye — &quot;Digital Munshi&quot;
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {teacherFeatures.map((f, i) => (
              <div
                key={i}
                className="card card-hover p-6 group cursor-default border-l-4 border-l-saffron"
              >
                <div className="w-12 h-12 bg-saffron/10 rounded-xl flex items-center justify-center text-xl mb-4 group-hover:scale-110 transition-transform">
                  {f.emoji}
                </div>
                <h4 className="text-base font-bold text-navy mb-0.5">
                  {f.title}
                </h4>
                <p className="text-xs text-saffron font-medium mb-2">
                  {f.titleHi}
                </p>
                <p className="text-sm text-text-secondary leading-relaxed">
                  {f.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Student features */}
        <div>
          <div className="flex items-center gap-2 mb-6">
            <div className="w-8 h-8 bg-navy rounded-lg flex items-center justify-center">
              <span className="text-white text-sm">🎓</span>
            </div>
            <h3
              className="text-xl font-bold text-navy"
              style={{ fontFamily: "'Baloo 2', cursive" }}
            >
              Students Ke Liye
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {studentFeatures.map((f, i) => (
              <div
                key={i}
                className="card card-hover p-6 group cursor-default border-l-4 border-l-navy"
              >
                <div className="w-12 h-12 bg-navy/10 rounded-xl flex items-center justify-center text-xl mb-4 group-hover:scale-110 transition-transform">
                  {f.emoji}
                </div>
                <h4 className="text-base font-bold text-navy mb-0.5">
                  {f.title}
                </h4>
                <p className="text-xs text-navy font-medium mb-2">
                  {f.titleHi}
                </p>
                <p className="text-sm text-text-secondary leading-relaxed">
                  {f.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ==============================
   SECTION: HOW IT WORKS
   ============================== */
function HowItWorksSection() {
  const steps = [
    {
      number: "01",
      title: "Teacher Signs Up & Adds Students",
      titleHi: "Teacher signup करे और students add करे",
      desc: "Phone number se OTP login. 2 minute mein setup. Students ka naam aur parent phone number daalo.",
      icon: "📲",
    },
    {
      number: "02",
      title: "Students Join via Class Code",
      titleHi: "Students class code se join करें",
      desc: "Har teacher ko unique class code milta hai. Student code enter kare — done!",
      icon: "🔗",
    },
    {
      number: "03",
      title: "Everything Tracked Automatically",
      titleHi: "Sab kuch automatic track hoga",
      desc: "Fees, attendance, tests — sab digital. Parents ko WhatsApp pe updates. Aap relax karo!",
      icon: "📊",
    },
  ];

  return (
    <section className="section-padding bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="inline-block bg-gold/10 text-amber-700 text-xs font-semibold px-3 py-1 rounded-full mb-3">
            🚀 How It Works
          </span>
          <h2
            className="text-3xl sm:text-4xl font-bold text-navy mb-2"
            style={{ fontFamily: "'Baloo 2', cursive" }}
          >
            Sirf 3 Steps Mein Shuru Karo
          </h2>
          <p className="text-text-secondary max-w-lg mx-auto">
            सिर्फ ३ steps में शुरू करो
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {/* Connector line (desktop) */}
          <div className="hidden md:block absolute top-20 left-[16.6%] right-[16.6%] h-0.5 bg-gradient-to-r from-saffron via-gold to-navy" />

          {steps.map((step, i) => (
            <div key={i} className="relative text-center">
              {/* Step circle */}
              <div className="w-16 h-16 bg-gradient-to-br from-saffron to-gold rounded-2xl flex items-center justify-center text-2xl mx-auto mb-5 shadow-lg relative z-10">
                {step.icon}
              </div>
              <div className="text-xs font-bold text-saffron mb-2">
                STEP {step.number}
              </div>
              <h3
                className="text-lg font-bold text-navy mb-1"
                style={{ fontFamily: "'Baloo 2', cursive" }}
              >
                {step.title}
              </h3>
              <p className="text-xs text-saffron mb-2">{step.titleHi}</p>
              <p className="text-sm text-text-secondary max-w-xs mx-auto">
                {step.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ==============================
   SECTION: PRICING
   ============================== */
function PricingSection() {
  const [isAnnual, setIsAnnual] = useState(false);

  const plans = [
    {
      name: "FREE",
      nameHi: "शुरुआत",
      price: 0,
      priceAnnual: 0,
      desc: "Coaching start karne ke liye",
      features: [
        "Up to 15 students",
        "Manual attendance",
        "Basic fee tracking",
        "Student list management",
      ],
      cta: "Free Shuru Karo",
      popular: false,
      color: "navy",
    },
    {
      name: "MUNSHI",
      nameHi: "मुंशी",
      price: 199,
      priceAnnual: 1990,
      desc: "Serious coaching ke liye",
      features: [
        "Unlimited students",
        "WhatsApp fee reminders",
        "Attendance reports",
        "Monthly P&L summary",
        "Receipt generation",
        "Priority support",
      ],
      cta: "Munshi Plan Lo",
      popular: true,
      color: "saffron",
    },
    {
      name: "GURU",
      nameHi: "गुरु",
      price: 499,
      priceAnnual: 4990,
      desc: "Full power coaching ke liye",
      features: [
        "Everything in Munshi +",
        "AI Test Generator (unlimited)",
        "AI Monthly Student Reports",
        "Marketplace featured listing",
        "Notes & PDF sharing",
        "Dedicated account manager",
      ],
      cta: "Guru Plan Lo",
      popular: false,
      color: "navy",
    },
  ];

  return (
    <section className="section-padding bg-offwhite" id="pricing">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span className="inline-block bg-saffron/10 text-saffron text-xs font-semibold px-3 py-1 rounded-full mb-3">
            💎 Pricing
          </span>
          <h2
            className="text-3xl sm:text-4xl font-bold text-navy mb-2"
            style={{ fontFamily: "'Baloo 2', cursive" }}
          >
            Simple Pricing, Bade Results
          </h2>
          <p className="text-text-secondary max-w-lg mx-auto mb-6">
            14-din ka free trial. Card ki zaroorat nahi।
          </p>

          {/* Toggle */}
          <div className="flex items-center justify-center gap-3">
            <span
              className={`text-sm font-medium ${
                !isAnnual ? "text-navy" : "text-text-muted"
              }`}
            >
              Monthly
            </span>
            <button
              onClick={() => setIsAnnual(!isAnnual)}
              className={`relative w-12 h-6 rounded-full transition-colors ${
                isAnnual ? "bg-saffron" : "bg-gray-300"
              }`}
            >
              <div
                className={`absolute top-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${
                  isAnnual ? "translate-x-6" : "translate-x-0.5"
                }`}
              />
            </button>
            <span
              className={`text-sm font-medium ${
                isAnnual ? "text-navy" : "text-text-muted"
              }`}
            >
              Annual
            </span>
            {isAnnual && (
              <span className="bg-green-100 text-green-700 text-xs font-bold px-2.5 py-0.5 rounded-full">
                2 Mahine FREE! 🎉
              </span>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {plans.map((plan, i) => (
            <div
              key={i}
              className={`card p-6 relative ${
                plan.popular
                  ? "border-2 border-saffron ring-4 ring-saffron/10 scale-[1.02]"
                  : ""
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-saffron text-white text-xs font-bold px-3 py-1 rounded-full">
                  ⭐ MOST POPULAR
                </div>
              )}

              <div className="text-center mb-6">
                <h3
                  className="text-lg font-bold text-navy"
                  style={{ fontFamily: "'Baloo 2', cursive" }}
                >
                  {plan.name}
                </h3>
                <p className="text-xs text-text-muted">{plan.nameHi}</p>
                <div className="mt-4">
                  <span className="text-4xl font-extrabold text-navy">
                    ₹{isAnnual ? plan.priceAnnual : plan.price}
                  </span>
                  <span className="text-sm text-text-muted">
                    /{isAnnual ? "year" : "month"}
                  </span>
                </div>
                <p className="text-xs text-text-muted mt-1">{plan.desc}</p>
              </div>

              <ul className="space-y-2.5 mb-6">
                {plan.features.map((f, j) => (
                  <li key={j} className="flex items-start gap-2 text-sm">
                    <span className="text-whatsapp mt-0.5 flex-shrink-0">
                      ✓
                    </span>
                    <span className="text-text-secondary">{f}</span>
                  </li>
                ))}
              </ul>

              <Link
                href="/auth/login?role=teacher"
                className={`w-full py-3 text-sm font-bold text-center block rounded-xl transition-all ${
                  plan.popular
                    ? "btn-saffron"
                    : "btn-outline"
                }`}
              >
                {plan.cta}
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ==============================
   SECTION: MARKETPLACE PREVIEW
   ============================== */
function MarketplacePreview() {
  const tutors = [
    {
      name: "Rajesh Sharma Sir",
      subject: "Mathematics",
      classes: "Class 9-12",
      rating: 4.8,
      reviews: 42,
      location: "Nai Sadak, Bharatpur",
      fee: "₹800-1200/mo",
      verified: true,
      avatar: "RS",
      color: "bg-blue-100 text-blue-700",
    },
    {
      name: "Sunita Ma'am",
      subject: "Science (Physics + Chemistry)",
      classes: "Class 10-12",
      rating: 4.9,
      reviews: 67,
      location: "Kumher Gate, Bharatpur",
      fee: "₹1000-1500/mo",
      verified: true,
      avatar: "SM",
      color: "bg-pink-100 text-pink-700",
    },
    {
      name: "Vikas Gupta Sir",
      subject: "English & Hindi",
      classes: "Class 6-10",
      rating: 4.7,
      reviews: 28,
      location: "Mathura Gate, Bharatpur",
      fee: "₹600-900/mo",
      verified: true,
      avatar: "VG",
      color: "bg-emerald-100 text-emerald-700",
    },
  ];

  return (
    <section className="section-padding bg-white" id="marketplace">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span className="inline-block bg-navy/10 text-navy text-xs font-semibold px-3 py-1 rounded-full mb-3">
            🔍 Tutor Marketplace
          </span>
          <h2
            className="text-3xl sm:text-4xl font-bold text-navy mb-2"
            style={{ fontFamily: "'Baloo 2', cursive" }}
          >
            Apne Area Ke Top Tutors
          </h2>
          <p className="text-text-secondary max-w-lg mx-auto">
            अपने एरिया के verified और trusted tutors खोजें
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
          {tutors.map((t, i) => (
            <div key={i} className="card card-hover p-5">
              <div className="flex items-start gap-3 mb-4">
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold text-sm ${t.color}`}
                >
                  {t.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-1.5">
                    <h4 className="font-bold text-navy text-sm truncate">
                      {t.name}
                    </h4>
                    {t.verified && (
                      <span className="flex-shrink-0 bg-blue-100 text-blue-600 text-[10px] font-bold px-1.5 py-0.5 rounded">
                        ✓ Verified
                      </span>
                    )}
                  </div>
                  <p className="text-xs text-text-secondary">{t.subject}</p>
                  <p className="text-[11px] text-text-muted">{t.classes}</p>
                </div>
              </div>

              <div className="flex items-center gap-3 mb-3 text-xs text-text-secondary">
                <span className="flex items-center gap-1">
                  <span className="text-gold">★</span> {t.rating} ({t.reviews} reviews)
                </span>
              </div>

              <div className="flex items-center justify-between text-xs">
                <span className="text-text-muted">📍 {t.location}</span>
                <span className="font-bold text-navy">{t.fee}</span>
              </div>

              <button className="w-full mt-4 py-2 text-sm font-semibold text-saffron border-2 border-saffron/20 hover:bg-saffron/5 rounded-xl transition-colors">
                Contact Karo →
              </button>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link
            href="/auth/login?role=student"
            className="btn-saffron px-8 py-3 text-sm font-bold shadow-lg"
          >
            Apne Area Ke Top Tutors Dhundo →
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ==============================
   SECTION: TESTIMONIALS / SOCIAL PROOF
   ============================== */
function TestimonialsSection() {
  const testimonials = [
    {
      name: "Ramesh Choudhary",
      role: "Maths Teacher, Bharatpur",
      text: "Pehle fees collect karna mushkil tha. Ab ShikshaOS se WhatsApp reminder bhejta hoon — 98% fees time pe aati hai!",
      avatar: "RC",
      color: "bg-orange-100 text-orange-700",
      rating: 5,
    },
    {
      name: "Kavita Sharma",
      role: "Science Teacher, Deeg",
      text: "AI se test banane mein bas 30 second lagte hain. Pehle 2 ghante lagte the. Mera time bach gaya students ko padhane ke liye.",
      avatar: "KS",
      color: "bg-purple-100 text-purple-700",
      rating: 5,
    },
    {
      name: "Mohd Aamir",
      role: "English Teacher, Bharatpur",
      text: "Parents bahut khush hain ki unhe attendance aur test ke updates WhatsApp pe milte hain. Profile bhi bana diya marketplace pe.",
      avatar: "MA",
      color: "bg-teal-100 text-teal-700",
      rating: 5,
    },
  ];

  return (
    <section className="section-padding bg-offwhite">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span className="inline-block bg-gold/10 text-amber-700 text-xs font-semibold px-3 py-1 rounded-full mb-3">
            💬 Teachers Ki Awaaz
          </span>
          <h2
            className="text-3xl sm:text-4xl font-bold text-navy mb-2"
            style={{ fontFamily: "'Baloo 2', cursive" }}
          >
            Teachers Ka Bharosa
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
          {testimonials.map((t, i) => (
            <div key={i} className="card p-6">
              <div className="flex gap-1 mb-3">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <span key={j} className="text-gold text-sm">
                    ★
                  </span>
                ))}
              </div>
              <p className="text-sm text-text-secondary leading-relaxed mb-4 italic">
              &quot;{t.text}&quot;
              </p>
              <div className="flex items-center gap-3">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-xs ${t.color}`}
                >
                  {t.avatar}
                </div>
                <div>
                  <p className="text-sm font-bold text-navy">{t.name}</p>
                  <p className="text-xs text-text-muted">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats bar */}
        <div className="card p-6 md:p-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { value: "50+", label: "Teachers", labelHi: "शिक्षक" },
              { value: "1,200+", label: "Students Tracked", labelHi: "छात्र" },
              { value: "500+", label: "Tests Generated", labelHi: "टेस्ट बनाए" },
              { value: "₹12L+", label: "Fees Collected", labelHi: "फ़ीस कलेक्ट" },
            ].map((s, i) => (
              <div key={i}>
                <p className="text-2xl sm:text-3xl font-extrabold text-saffron">
                  {s.value}
                </p>
                <p className="text-sm font-medium text-navy">{s.label}</p>
                <p className="text-xs text-text-muted">{s.labelHi}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ==============================
   SECTION: FAQ
   ============================== */
function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      q: "Kya yeh offline kaam karta hai?",
      qHi: "क्या ये ऑफ़लाइन काम करता है?",
      a: "Haan! Attendance marking 100% offline kaam karta hai. Jab internet aaye, data automatically sync ho jaata hai. 'Sync Pending' badge dikhega jab tak data upload nahi hota.",
    },
    {
      q: "Data safe hai?",
      qHi: "डेटा सुरक्षित है?",
      a: "Bilkul safe. Aapka saara data encrypted hai aur India ke servers pe stored hai. Hum DPDP Act 2023 ke compliance mein hain. Koi bhi third-party aapka data nahi dekh sakta.",
    },
    {
      q: "WhatsApp se kaise connect hoga?",
      qHi: "WhatsApp से कैसे कनेक्ट होगा?",
      a: "Ek baar setup karne ke baad, automatically fee reminders, attendance alerts, aur monthly reports parents ko WhatsApp pe bheje jaayenge. Aapko kuch karna nahi padega!",
    },
    {
      q: "Kya students ka phone number parents ko dikhega?",
      qHi: "क्या phone number दिखेगा?",
      a: "Nahi. Marketplace pe teacher ka phone number hidden rehta hai. Contact sirf in-app enquiry ya WhatsApp deep link se hota hai — privacy guaranteed.",
    },
    {
      q: "Free plan mein kya-kya milega?",
      qHi: "Free plan में क्या मिलेगा?",
      a: "15 students tak free mein manage kar sakte ho — attendance, basic fee tracking, aur student list. Jab aapka coaching bada ho, tab Munshi ya Guru plan le lena. No pressure!",
    },
    {
      q: "Kya Hindi mein test bana sakte hain?",
      qHi: "क्या हिंदी में test बना सकते हैं?",
      a: "Haan! AI Test Generator Hindi, English, aur Hinglish teeno languages mein test bana sakta hai. RBSE aur CBSE dono boards support hain.",
    },
  ];

  return (
    <section className="section-padding bg-white" id="faq">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span className="inline-block bg-navy/10 text-navy text-xs font-semibold px-3 py-1 rounded-full mb-3">
            ❓ FAQ
          </span>
          <h2
            className="text-3xl sm:text-4xl font-bold text-navy mb-2"
            style={{ fontFamily: "'Baloo 2', cursive" }}
          >
            Aksar Poochhe Jaane Wale Sawaal
          </h2>
          <p className="text-text-secondary">
            अक्सर पूछे जाने वाले सवाल
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div key={i} className="card overflow-hidden">
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between p-5 text-left hover:bg-gray-50 transition-colors"
              >
                <div>
                  <span className="text-sm font-semibold text-navy block">
                    {faq.q}
                  </span>
                  <span className="text-xs text-text-muted">{faq.qHi}</span>
                </div>
                <svg
                  className={`w-5 h-5 text-text-muted flex-shrink-0 ml-4 transition-transform ${
                    openIndex === i ? "rotate-180" : ""
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
              {openIndex === i && (
                <div className="px-5 pb-5 text-sm text-text-secondary leading-relaxed border-t border-border pt-3">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ==============================
   SECTION: CTA BOTTOM
   ============================== */
function CTABottom() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-navy via-navy-light to-navy py-16 md:py-20">
      <div className="absolute top-0 right-0 w-96 h-96 bg-saffron/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-gold/10 rounded-full blur-3xl" />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center">
        <h2
          className="text-3xl sm:text-4xl font-bold text-white mb-3"
          style={{ fontFamily: "'Baloo 2', cursive" }}
        >
          Ready Ho? Abhi Shuru Karo! 🚀
        </h2>
        <p className="text-white/70 mb-8 max-w-md mx-auto">
          14-din ka free trial. Card ki zaroorat nahi. 2 minute mein setup.
          <br />
          <span className="text-xs text-white/50">
            १४ दिन का free trial. कार्ड की ज़रूरत नहीं।
          </span>
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/auth/login?role=teacher"
            className="bg-saffron hover:bg-saffron-dark text-white font-bold px-8 py-4 text-base rounded-xl transition-all shadow-lg hover:shadow-xl inline-flex items-center justify-center gap-2"
          >
            Teacher Hoon — Free Shuru Karo
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
          <Link
            href="/auth/login?role=student"
            className="border-2 border-white/30 hover:bg-white/10 text-white font-bold px-8 py-4 text-base rounded-xl transition-all inline-flex items-center justify-center"
          >
            Student Hoon — Tutor Dhundo
          </Link>
        </div>
      </div>
    </section>
  );
}

/* ==============================
   MAIN PAGE
   ============================== */
export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <ProblemSection />
        <SolutionSection />
        <HowItWorksSection />
        <PricingSection />
        <MarketplacePreview />
        <TestimonialsSection />
        <FAQSection />
        <CTABottom />
      </main>
      <Footer />
      <WhatsAppFAB />
    </>
  );
}
