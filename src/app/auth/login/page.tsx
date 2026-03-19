"use client";

import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialRole = searchParams.get("role") || "teacher";

  const [step, setStep] = useState<"phone" | "otp">("phone");
  const [phone, setPhone] = useState("");
  const [otp, setOtp] = useState("");
  const [role, setRole] = useState<string>(initialRole);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSendOTP = async () => {
    if (phone.length !== 10) {
      setError("Sahi phone number daalo (10 digits)");
      return;
    }
    setLoading(true);
    setError("");
    // Mock OTP send
    await new Promise((r) => setTimeout(r, 1000));
    setLoading(false);
    setStep("otp");
  };

  const handleVerifyOTP = async () => {
    if (otp !== "123456") {
      setError("Galat OTP. Try: 123456");
      return;
    }
    setLoading(true);
    setError("");
    await new Promise((r) => setTimeout(r, 800));
    // Store mock auth
    if (typeof window !== "undefined") {
      localStorage.setItem("shikshaos_user", JSON.stringify({ phone, role, name: "" }));
    }
    // Route based on role
    if (role === "teacher") {
      router.push("/auth/onboarding/teacher");
    } else if (role === "student") {
      router.push("/auth/onboarding/student");
    } else if (role === "parent") {
      router.push("/dashboard/parent");
    } else if (role === "admin") {
      router.push("/admin");
    }
  };

  const progressWidth = step === "phone" ? "50%" : "100%";

  return (
    <div className="min-h-screen bg-offwhite flex items-center justify-center px-4 py-8">
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-saffron/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-gold/10 rounded-full blur-3xl" />

      <div className="w-full max-w-md relative">
        {/* Back to home */}
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm text-text-secondary hover:text-navy mb-6 transition-colors"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Home
        </Link>

        <div className="card p-6 md:p-8">
          {/* Logo */}
          <div className="text-center mb-6">
            <div className="w-12 h-12 rounded-xl bg-saffron flex items-center justify-center mx-auto mb-3">
              <span className="text-white text-2xl font-bold" style={{ fontFamily: "'Baloo 2', cursive" }}>S</span>
            </div>
            <h1 className="text-2xl font-bold text-navy" style={{ fontFamily: "'Baloo 2', cursive" }}>
              Login / Signup
            </h1>
            <p className="text-sm text-text-muted mt-1">
              Phone number se OTP login — password ki zaroorat nahi
            </p>
          </div>

          {/* Progress bar (WhatsApp green) */}
          <div className="w-full h-1.5 bg-gray-100 rounded-full mb-6 overflow-hidden">
            <div
              className="h-full bg-whatsapp rounded-full transition-all duration-500"
              style={{ width: progressWidth }}
            />
          </div>

          {/* Role selector */}
          {step === "phone" && (
            <div className="mb-5">
              <label className="text-xs font-semibold text-text-secondary mb-2 block">
                Aap kaun ho? <span className="text-text-muted">(आप कौन हो?)</span>
              </label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { value: "teacher", label: "Teacher", emoji: "👨‍🏫", labelHi: "शिक्षक" },
                  { value: "student", label: "Student", emoji: "🎓", labelHi: "छात्र" },
                  { value: "parent", label: "Parent", emoji: "👨‍👩‍👧", labelHi: "अभिभावक" },
                  { value: "admin", label: "Admin", emoji: "⚙️", labelHi: "एडमिन" },
                ].map((r) => (
                  <button
                    key={r.value}
                    onClick={() => setRole(r.value)}
                    className={`p-3 rounded-xl border-2 text-center transition-all ${
                      role === r.value
                        ? "border-saffron bg-saffron/5"
                        : "border-border hover:border-gray-300"
                    }`}
                  >
                    <span className="text-lg block">{r.emoji}</span>
                    <span className="text-xs font-semibold text-navy block">
                      {r.label}
                    </span>
                    <span className="text-[10px] text-text-muted">
                      {r.labelHi}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Phone input */}
          {step === "phone" && (
            <div>
              <label className="text-xs font-semibold text-text-secondary mb-2 block">
                Phone Number <span className="text-text-muted">(फ़ोन नंबर)</span>
              </label>
              <div className="flex">
                <span className="flex items-center px-3 bg-gray-50 border border-r-0 border-border rounded-l-xl text-sm text-text-secondary font-medium">
                  +91
                </span>
                <input
                  type="tel"
                  maxLength={10}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                  placeholder="9876543210"
                  className="flex-1 px-4 py-3 border border-border rounded-r-xl text-sm focus:outline-none focus:ring-2 focus:ring-saffron/30 focus:border-saffron transition-all"
                />
              </div>

              {error && (
                <p className="text-xs text-red-500 mt-2">⚠️ {error}</p>
              )}

              <button
                onClick={handleSendOTP}
                disabled={loading || phone.length < 10}
                className="w-full btn-saffron py-3 mt-4 text-sm font-bold disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? "OTP bhej rahe hain..." : "OTP Bhejo →"}
              </button>

              {/* Consent */}
              <p className="text-[10px] text-text-muted mt-3 text-center leading-relaxed">
                Signup karke aap hamari{" "}
                <a href="#" className="text-saffron underline">
                  Terms
                </a>{" "}
                aur{" "}
                <a href="#" className="text-saffron underline">
                  Privacy Policy
                </a>{" "}
                se agree karte ho. DPDP Act 2023 compliant. ✓
              </p>
            </div>
          )}

          {/* OTP input */}
          {step === "otp" && (
            <div>
              <label className="text-xs font-semibold text-text-secondary mb-2 block">
                OTP enter karo <span className="text-text-muted">(+91 {phone} pe bheja)</span>
              </label>
              <input
                type="text"
                maxLength={6}
                value={otp}
                onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                placeholder="● ● ● ● ● ●"
                className="w-full px-4 py-3 border border-border rounded-xl text-center text-lg tracking-[0.5em] font-mono focus:outline-none focus:ring-2 focus:ring-saffron/30 focus:border-saffron transition-all"
              />

              {error && (
                <p className="text-xs text-red-500 mt-2">⚠️ {error}</p>
              )}

              <button
                onClick={handleVerifyOTP}
                disabled={loading || otp.length < 6}
                className="w-full btn-saffron py-3 mt-4 text-sm font-bold disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? "Verify ho raha hai..." : "Verify Karo ✓"}
              </button>

              <div className="flex items-center justify-between mt-3">
                <button
                  onClick={() => {
                    setStep("phone");
                    setOtp("");
                    setError("");
                  }}
                  className="text-xs text-text-muted hover:text-navy transition-colors"
                >
                  ← Phone number badlo
                </button>
                <button className="text-xs text-saffron hover:text-saffron-dark font-medium transition-colors">
                  OTP dobara bhejo
                </button>
              </div>

              <p className="text-[10px] text-text-muted mt-4 text-center bg-gold/5 p-2 rounded-lg">
                💡 Demo ke liye OTP: <span className="font-bold text-navy">123456</span>
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-offwhite flex items-center justify-center"><p className="text-text-muted">Loading...</p></div>}>
      <LoginForm />
    </Suspense>
  );
}
