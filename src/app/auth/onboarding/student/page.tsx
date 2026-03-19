"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function StudentOnboarding() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({
    name: "",
    classCode: "",
    className: "10th",
    board: "RBSE",
    area: "Bharatpur",
  });

  const steps = [
    { title: "Join Class", titleHi: "कक्षा जॉइन करें" },
    { title: "Profile", titleHi: "प्रोफ़ाइल" },
    { title: "Done!", titleHi: "तैयार!" },
  ];

  const progressWidth = `${((currentStep + 1) / steps.length) * 100}%`;

  const next = () => {
    if (currentStep < steps.length - 1) setCurrentStep(currentStep + 1);
  };

  const prev = () => {
    if (currentStep > 0) setCurrentStep(currentStep - 1);
  };

  const goToDashboard = () => {
    if (typeof window !== "undefined") {
      const user = JSON.parse(localStorage.getItem("shikshaos_user") || "{}");
      user.name = formData.name;
      user.onboarded = true;
      localStorage.setItem("shikshaos_user", JSON.stringify(user));
    }
    router.push("/dashboard/student");
  };

  return (
    <div className="min-h-screen bg-offwhite flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-md">
        <div className="card p-6 md:p-8">
          {/* Header */}
          <div className="text-center mb-4">
            <div className="w-12 h-12 rounded-xl bg-navy flex items-center justify-center mx-auto mb-3">
              <span className="text-white text-xl">🎓</span>
            </div>
            <h1 className="text-xl font-bold text-navy" style={{ fontFamily: "'Baloo 2', cursive" }}>
              Student Onboarding
            </h1>
            <p className="text-xs text-text-muted">
              Step {currentStep + 1}: {steps[currentStep].title} ({steps[currentStep].titleHi})
            </p>
          </div>

          {/* Progress */}
          <div className="w-full h-2 bg-gray-100 rounded-full mb-6 overflow-hidden">
            <div className="h-full bg-whatsapp rounded-full transition-all duration-500" style={{ width: progressWidth }} />
          </div>

          {/* Step 1: Class Code */}
          {currentStep === 0 && (
            <div className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-text-secondary mb-1.5 block">
                  Class Code <span className="text-text-muted">(Teacher ne diya hoga)</span>
                </label>
                <input
                  type="text"
                  value={formData.classCode}
                  onChange={(e) => setFormData({ ...formData, classCode: e.target.value.toUpperCase() })}
                  placeholder="e.g. MATH-RS-2025"
                  className="w-full px-4 py-3 border border-border rounded-xl text-sm text-center tracking-wider font-mono uppercase focus:outline-none focus:ring-2 focus:ring-saffron/30 focus:border-saffron"
                />
              </div>
              <div className="text-center">
                <span className="text-xs text-text-muted">ya</span>
              </div>
              <button className="w-full py-3 border-2 border-navy/20 text-navy rounded-xl text-sm font-semibold hover:bg-navy/5 transition-colors">
                🔍 Tutor Marketplace se dhundo
              </button>
            </div>
          )}

          {/* Step 2: Profile */}
          {currentStep === 1 && (
            <div className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-text-secondary mb-1.5 block">
                  Aapka Naam <span className="text-text-muted">(आपका नाम)</span>
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Priya Gupta"
                  className="w-full px-4 py-3 border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-saffron/30"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-semibold text-text-secondary mb-1.5 block">Class</label>
                  <select
                    value={formData.className}
                    onChange={(e) => setFormData({ ...formData, className: e.target.value })}
                    className="w-full px-3 py-3 border border-border rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-saffron/30"
                  >
                    {["6th", "7th", "8th", "9th", "10th", "11th", "12th"].map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold text-text-secondary mb-1.5 block">Board</label>
                  <select
                    value={formData.board}
                    onChange={(e) => setFormData({ ...formData, board: e.target.value })}
                    className="w-full px-3 py-3 border border-border rounded-xl text-sm bg-white focus:outline-none focus:ring-2 focus:ring-saffron/30"
                  >
                    <option value="RBSE">RBSE</option>
                    <option value="CBSE">CBSE</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="text-xs font-semibold text-text-secondary mb-1.5 block">
                  Area <span className="text-text-muted">(इलाका)</span>
                </label>
                <input
                  type="text"
                  value={formData.area}
                  onChange={(e) => setFormData({ ...formData, area: e.target.value })}
                  placeholder="e.g. Kumher Gate, Bharatpur"
                  className="w-full px-4 py-3 border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-saffron/30"
                />
              </div>
            </div>
          )}

          {/* Step 3: Done */}
          {currentStep === 2 && (
            <div className="text-center py-6">
              <div className="w-20 h-20 bg-navy/10 rounded-full flex items-center justify-center text-4xl mx-auto mb-4">
                🎓
              </div>
              <h2 className="text-2xl font-bold text-navy mb-2" style={{ fontFamily: "'Baloo 2', cursive" }}>
                Swagat Hai, {formData.name || "Student"}!
              </h2>
              <p className="text-sm text-text-secondary mb-6">
                Ab apne tutors dhundo, doubts solve karo, aur padhai mein aage badho! 📚
              </p>
              <button onClick={goToDashboard} className="btn-saffron w-full py-3.5 text-sm font-bold">
                Dashboard Pe Chalo →
              </button>
            </div>
          )}

          {/* Nav buttons */}
          {currentStep < 2 && (
            <div className="flex items-center justify-between mt-6">
              <button onClick={prev} disabled={currentStep === 0} className="text-sm text-text-muted hover:text-navy disabled:opacity-30 transition-colors">
                ← Back
              </button>
              <button onClick={next} className="btn-saffron px-6 py-2.5 text-sm font-bold">
                Next →
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
