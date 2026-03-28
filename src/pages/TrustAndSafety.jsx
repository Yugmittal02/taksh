import React, { useState } from "react";
import "../App.css";

const sections = [
  {
    label: "Privacy Policy",
    content: (
      <div>
        <h2>Privacy Policy</h2>
        <p>
          We are committed to protecting your privacy. All personal information is handled securely and never shared with third parties without your consent. For more details, please review our full privacy policy.
        </p>
        <ul>
          <li>Data Collection: We only collect information necessary for platform functionality.</li>
          <li>Data Usage: Your data is used solely for improving your experience and is never sold.</li>
          <li>Security: We use industry-standard security measures to protect your information.</li>
        </ul>
      </div>
    ),
  },
  {
    label: "Terms of Service",
    content: (
      <div>
        <h2>Terms of Service</h2>
        <p>
          By using our platform, you agree to abide by our terms of service. These terms outline your rights, responsibilities, and acceptable use of our services. Please read them carefully.
        </p>
        <ul>
          <li>Account Responsibility: Keep your login credentials secure.</li>
          <li>Acceptable Use: Do not misuse the platform or engage in prohibited activities.</li>
          <li>Termination: We reserve the right to suspend accounts violating our terms.</li>
        </ul>
      </div>
    ),
  },
  {
    label: "Teacher Verification Policy",
    content: (
      <div>
        <h2>Teacher Verification Policy</h2>
        <p>
          All teachers undergo a strict verification process to ensure safety and quality for our users.
        </p>
        <ul>
          <li>Document Verification: Teachers must submit valid ID and qualification proofs.</li>
          <li>Background Checks: We conduct background checks for authenticity and safety.</li>
          <li>Continuous Review: Teacher profiles are regularly reviewed for compliance.</li>
        </ul>
      </div>
    ),
  },
  {
    label: "Content Safety Policy",
    content: (
      <div>
        <h2>Content Safety Policy</h2>
        <p>
          We are dedicated to maintaining a safe and respectful environment for all users.
        </p>
        <ul>
          <li>Reporting: Users can report inappropriate content or behavior at any time.</li>
          <li>Moderation: All reports are reviewed promptly by our safety team.</li>
          <li>Zero Tolerance: Harassment, abuse, or illegal content will result in immediate action.</li>
        </ul>
      </div>
    ),
  },
];

const TrustAndSafety = () => {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div className="trust-safety-container" style={{ maxWidth: 800, margin: "2rem auto", padding: "2rem", background: "#fff", borderRadius: 12, boxShadow: "0 2px 16px rgba(0,0,0,0.06)" }}>
      <h1 style={{ textAlign: "center", marginBottom: 32 }}>Trust & Safety</h1>
      <div style={{ display: "flex", gap: 8, marginBottom: 24, justifyContent: "center", flexWrap: "wrap" }}>
        {sections.map((section, idx) => (
          <button
            key={section.label}
            onClick={() => setActiveTab(idx)}
            style={{
              padding: "10px 20px",
              border: "none",
              borderRadius: 6,
              background: idx === activeTab ? "#0F172A" : "#E2E8F0",
              color: idx === activeTab ? "#fff" : "#0F172A",
              fontWeight: 600,
              cursor: "pointer",
              boxShadow: idx === activeTab ? "0 2px 8px rgba(16,23,42,0.08)" : "none",
              transition: "all 0.2s"
            }}
            aria-selected={idx === activeTab}
            aria-controls={`tab-panel-${idx}`}
          >
            {section.label}
          </button>
        ))}
      </div>
      <div id={`tab-panel-${activeTab}`} style={{ marginTop: 16 }}>
        {sections[activeTab].content}
      </div>
      <div style={{ marginTop: 40, borderTop: "1px solid #E2E8F0", paddingTop: 24 }}>
        <h3>Contact & Support</h3>
        <p>
          If you have any questions or concerns about trust and safety, please contact us:<br />
          <strong>Email:</strong> support@padhapathi.com<br />
          <strong>Phone:</strong> +1-800-123-4567
        </p>
      </div>
    </div>
  );
};

export default TrustAndSafety;
