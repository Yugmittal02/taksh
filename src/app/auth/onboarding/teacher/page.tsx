"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const steps = [
  { title: "Basic Info", titleHi: "बेसिक जानकारी" },
  { title: "City & Institute", titleHi: "शहर और संस्थान" },
  { title: "Subjects", titleHi: "विषय" },
  { title: "Add Students", titleHi: "छात्र जोड़ें" },
  { title: "Fee Date", titleHi: "फ़ीस तारीख" },
  { title: "Done!", titleHi: "तैयार!" },
];

export default function TeacherOnboarding() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({
    name: "",
    city: "Bharatpur",
    institute: "",
    subjects: [] as string[],
    classes: [] as string[],
    students: [
      { name: "", parentPhone: "", className: "", fee: "" },
      { name: "", parentPhone: "", className: "", fee: "" },
      { name: "", parentPhone: "", className: "", fee: "" },
    ],
    feeDate: "1",
  });
  const [showConfetti, setShowConfetti] = useState(false);

  const progressWidth = `${((currentStep + 1) / steps.length) * 100}%`;

  const subjects = ["Maths", "Science", "Physics", "Chemistry", "Biology", "Hindi", "English", "Social Science", "Computer Science"];
  const classOptions = ["6th", "7th", "8th", "9th", "10th", "11th", "12th"];

  const toggleSubject = (s: string) => {
    setFormData((prev) => ({
      ...prev,
      subjects: prev.subjects.includes(s)
        ? prev.subjects.filter((x) => x !== s)
        : [...prev.subjects, s],
    }));
  };

  const toggleClass = (c: string) => {
    setFormData((prev) => ({
      ...prev,
      classes: prev.classes.includes(c)
        ? prev.classes.filter((x) => x !== c)
        : [...prev.classes, c],
    }));
  };

  const next = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
      if (currentStep + 1 === steps.length - 1) {
        setShowConfetti(true);
        setTimeout(() => setShowConfetti(false), 4000);
      }
    }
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
    router.push("/dashboard/teacher");
  };

  return (
    <div className="min-h-screen bg-offwhite flex items-center justify-center px-4 py-8 relative">
      {/* Confetti */}
      {showConfetti && (
        <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
          {Array.from({ length: 50 }).map((_, i) => (
            <div
              key={i}
              className="absolute animate-bounce"
              style={{
                left: `${Math.random() * 100}%`,
                top: `-${Math.random() * 20}%`,
                animationDelay: `${Math.random() * 2}s`,
                animationDuration: `${2 + Math.random() * 3}s`,
                fontSize: `${16 + Math.random() * 16}px`,
              }}
            >
              {["🎉", "🎊", "✨", "🎓", "⭐"][Math.floor(Math.random() * 5)]}
            </div>
          ))}
        </div>
      )}

      <div className="w-full max-w-lg relative">
        <div className="card p-6 md:p-8">
          {/* Header */}
          <div className="text-center mb-4">
            <h1 className="text-xl font-bold text-navy" style={{ fontFamily: "'Baloo 2', cursive" }}>
              Teacher Onboarding
            </h1>
            <p className="text-xs text-text-muted">
              Step {currentStep + 1} of {steps.length}: {steps[currentStep].title}
              <span className="ml-1 text-text-muted">({steps[currentStep].titleHi})</span>
            </p>
          </div>

          {/* Progress bar (WhatsApp green) */}
          <div className="w-full h-2 bg-gray-100 rounded-full mb-6 overflow-hidden">
            <div
              className="h-full bg-whatsapp rounded-full transition-all duration-500"
              style={{ width: progressWidth }}
            />
          </div>

          {/* Step 1: Name */}
          {currentStep === 0 && (
            <div className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-text-secondary mb-1.5 block">
                  Aapka Naam <span className="text-text-muted">(आपका नाम)</span>
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Rajesh Sharma"
                  className="w-full px-4 py-3 border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-saffron/30 focus:border-saffron"
                />
              </div>
            </div>
          )}

          {/* Step 2: City & Institute */}
          {currentStep === 1 && (
            <div className="space-y-4">
              <div>
                <label className="text-xs font-semibold text-text-secondary mb-1.5 block">
                  City <span className="text-text-muted">(शहर)</span>
                </label>
                <select
                  value={formData.city}
                  onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                  className="w-full px-4 py-3 border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-saffron/30 focus:border-saffron bg-white"
                >
                  <option value="Bharatpur">Bharatpur</option>
                  <option value="Deeg">Deeg</option>
                  <option value="Kaman">Kaman</option>
                  <option value="Kumher">Kumher</option>
                  <option value="Nadbai">Nadbai</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-semibold text-text-secondary mb-1.5 block">
                  Institute / Coaching Name <span className="text-text-muted">(कोचिंग का नाम)</span>
                </label>
                <input
                  type="text"
                  value={formData.institute}
                  onChange={(e) => setFormData({ ...formData, institute: e.target.value })}
                  placeholder="e.g. Sharma Coaching Classes"
                  className="w-full px-4 py-3 border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-saffron/30 focus:border-saffron"
                />
              </div>
            </div>
          )}

          {/* Step 3: Subjects + Classes */}
          {currentStep === 2 && (
            <div className="space-y-5">
              <div>
                <label className="text-xs font-semibold text-text-secondary mb-2 block">
                  Kaunse Subjects padhate ho? <span className="text-text-muted">(विषय)</span>
                </label>
                <div className="flex flex-wrap gap-2">
                  {subjects.map((s) => (
                    <button
                      key={s}
                      onClick={() => toggleSubject(s)}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
                        formData.subjects.includes(s)
                          ? "bg-saffron text-white border-saffron"
                          : "bg-white text-text-secondary border-border hover:border-saffron/50"
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-xs font-semibold text-text-secondary mb-2 block">
                  Kaunsi Classes? <span className="text-text-muted">(कक्षा)</span>
                </label>
                <div className="flex flex-wrap gap-2">
                  {classOptions.map((c) => (
                    <button
                      key={c}
                      onClick={() => toggleClass(c)}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
                        formData.classes.includes(c)
                          ? "bg-navy text-white border-navy"
                          : "bg-white text-text-secondary border-border hover:border-navy/50"
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Step 4: Add Students */}
          {currentStep === 3 && (
            <div className="space-y-4">
              <p className="text-xs text-text-muted mb-2">
                Pehle 3 students add karo <span className="text-text-muted">(शुरुआत करें)</span>
              </p>
              {formData.students.map((student, i) => (
                <div key={i} className="p-3 bg-gray-50 rounded-xl space-y-2">
                  <p className="text-xs font-bold text-navy">Student {i + 1}</p>
                  <input
                    type="text"
                    value={student.name}
                    onChange={(e) => {
                      const updated = [...formData.students];
                      updated[i] = { ...updated[i], name: e.target.value };
                      setFormData({ ...formData, students: updated });
                    }}
                    placeholder="Student ka naam"
                    className="w-full px-3 py-2 border border-border rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-saffron/20"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={student.parentPhone}
                      onChange={(e) => {
                        const updated = [...formData.students];
                        updated[i] = { ...updated[i], parentPhone: e.target.value };
                        setFormData({ ...formData, students: updated });
                      }}
                      placeholder="Parent phone"
                      className="px-3 py-2 border border-border rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-saffron/20"
                    />
                    <input
                      type="text"
                      value={student.fee}
                      onChange={(e) => {
                        const updated = [...formData.students];
                        updated[i] = { ...updated[i], fee: e.target.value };
                        setFormData({ ...formData, students: updated });
                      }}
                      placeholder="Monthly fee (₹)"
                      className="px-3 py-2 border border-border rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-saffron/20"
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Step 5: Fee Date */}
          {currentStep === 4 && (
            <div className="space-y-4">
              <label className="text-xs font-semibold text-text-secondary mb-2 block">
                Fees kaunsi date pe collect karte ho? <span className="text-text-muted">(फ़ीस तारीख)</span>
              </label>
              <div className="grid grid-cols-3 gap-3">
                {["1", "5", "10"].map((d) => (
                  <button
                    key={d}
                    onClick={() => setFormData({ ...formData, feeDate: d })}
                    className={`p-4 rounded-xl border-2 text-center transition-all ${
                      formData.feeDate === d
                        ? "border-saffron bg-saffron/5"
                        : "border-border hover:border-saffron/30"
                    }`}
                  >
                    <span className="text-2xl font-bold text-navy block">{d}</span>
                    <span className="text-xs text-text-muted">
                      {d === "1" ? "Pehli" : d === "5" ? "Paanchvi" : "Dasvi"} tarikh
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 6: Done! */}
          {currentStep === 5 && (
            <div className="text-center py-6">
              <div className="w-20 h-20 bg-whatsapp/10 rounded-full flex items-center justify-center text-4xl mx-auto mb-4">
                🎉
              </div>
              <h2
                className="text-2xl font-bold text-navy mb-2"
                style={{ fontFamily: "'Baloo 2', cursive" }}
              >
                Badhai Ho, {formData.name || "Teacher"} Ji!
              </h2>
              <p className="text-sm text-text-secondary mb-1">
                Aapka Digital Munshi taiyaar hai! 🚀
              </p>
              <p className="text-xs text-text-muted mb-6">
                आपका डिजिटल मुंशी तैयार है!
              </p>

              <div className="bg-whatsapp/5 border border-whatsapp/20 rounded-xl p-4 mb-6 text-left">
                <p className="text-xs text-whatsapp font-semibold mb-1">📱 WhatsApp Message Sent:</p>
                <p className="text-xs text-text-secondary italic">
                  &quot;Namaste {formData.name || "Teacher"} Sir/Ma&apos;am! 🎓 ShikshaOS pe aapka swagat hai!
                  Apne students add karne ke liye yahan click karein: [LINK]&quot;
                </p>
              </div>

              <button
                onClick={goToDashboard}
                className="btn-saffron w-full py-3.5 text-sm font-bold"
              >
                Dashboard Pe Chalo →
              </button>
            </div>
          )}

          {/* Navigation buttons */}
          {currentStep < 5 && (
            <div className="flex items-center justify-between mt-6">
              <button
                onClick={prev}
                disabled={currentStep === 0}
                className="text-sm text-text-muted hover:text-navy disabled:opacity-30 transition-colors"
              >
                ← Back
              </button>
              <button
                onClick={next}
                className="btn-saffron px-6 py-2.5 text-sm font-bold"
              >
                {currentStep === 4 ? "Done ✓" : "Next →"}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
