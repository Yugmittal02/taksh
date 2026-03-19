"use client";

import Link from "next/link";
import { mockTeacherStats, mockRecentActivity } from "@/lib/mock-data";

export default function TeacherDashboard() {
  const stats = mockTeacherStats;

  const kpiCards = [
    { label: "Total Students", labelHi: "कुल छात्र", value: stats.totalStudents.toString(), icon: "👥", color: "bg-blue-50 text-blue-600", href: "/dashboard/teacher/students" },
    { label: "Pending Fees", labelHi: "बाकी फ़ीस", value: `₹${stats.pendingFees.toLocaleString("en-IN")}`, icon: "💰", color: "bg-red-50 text-red-600", href: "/dashboard/teacher/fees" },
    { label: "Today's Attendance", labelHi: "आज की उपस्थिति", value: `${stats.todayAttendance}%`, icon: "📋", color: "bg-green-50 text-green-600", href: "/dashboard/teacher/attendance" },
    { label: "Tests Due", labelHi: "पेंडिंग टेस्ट", value: stats.testsDue.toString(), icon: "📝", color: "bg-purple-50 text-purple-600", href: "/dashboard/teacher/tests" },
  ];

  const quickActions = [
    { label: "Mark Attendance", labelHi: "अटेंडेंस लगाओ", icon: "📋", href: "/dashboard/teacher/attendance", color: "btn-saffron" },
    { label: "Send Fee Reminder", labelHi: "फ़ीस रिमाइंडर भेजो", icon: "📱", href: "/dashboard/teacher/fees", color: "btn-navy" },
    { label: "Generate Test", labelHi: "टेस्ट बनाओ", icon: "🤖", href: "/dashboard/teacher/tests", color: "btn-outline" },
  ];

  const activityIcons: Record<string, string> = {
    fee: "💰",
    attendance: "📋",
    test: "📝",
    student: "👤",
  };

  return (
    <div>
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-navy" style={{ fontFamily: "'Baloo 2', cursive" }}>
          Namaste, Rajesh Sir! 🙏
        </h1>
        <p className="text-sm text-text-secondary">
          Aaj ka dashboard — <span className="text-text-muted">आज का डैशबोर्ड</span>
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4 mb-6">
        {kpiCards.map((card, i) => (
          <Link
            key={i}
            href={card.href}
            className="card card-hover p-4 group"
          >
            <div className="flex items-center justify-between mb-3">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg ${card.color}`}>
                {card.icon}
              </div>
              <svg className="w-4 h-4 text-text-muted group-hover:text-saffron transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
            <p className="text-xl md:text-2xl font-bold text-navy">{card.value}</p>
            <p className="text-xs text-text-secondary">{card.label}</p>
            <p className="text-[10px] text-text-muted">{card.labelHi}</p>
          </Link>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="mb-6">
        <h2 className="text-sm font-bold text-navy mb-3" style={{ fontFamily: "'Baloo 2', cursive" }}>
          Quick Actions <span className="text-text-muted font-normal">(जल्दी करो)</span>
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {quickActions.map((action, i) => (
            <Link
              key={i}
              href={action.href}
              className={`${action.color} px-4 py-3 text-sm font-bold text-center`}
            >
              <span className="mr-2">{action.icon}</span>
              {action.label}
            </Link>
          ))}
        </div>
      </div>

      {/* Referral Banner */}
      <div className="card bg-gradient-to-r from-navy to-navy-light p-5 mb-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <div>
            <p className="text-white text-sm font-bold">🎁 Refer a Teacher, Get 1 Month FREE!</p>
            <p className="text-white/60 text-xs">
              Ek teacher ko refer karo jo 30 din ruke — aapka 1 mahina free!
            </p>
          </div>
          <button className="bg-gold text-navy text-xs font-bold px-4 py-2 rounded-lg hover:bg-gold-light transition-colors flex-shrink-0">
            Share Referral Link 🔗
          </button>
        </div>
      </div>

      {/* Recent Activity */}
      <div>
        <h2 className="text-sm font-bold text-navy mb-3" style={{ fontFamily: "'Baloo 2', cursive" }}>
          Recent Activity <span className="text-text-muted font-normal">(हाल की गतिविधि)</span>
        </h2>
        <div className="card divide-y divide-border">
          {mockRecentActivity.map((activity, i) => (
            <div key={i} className="flex items-start gap-3 p-4">
              <div className="w-8 h-8 bg-gray-50 rounded-lg flex items-center justify-center text-sm flex-shrink-0">
                {activityIcons[activity.type] || "📌"}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-text-secondary">{activity.text}</p>
                <p className="text-[10px] text-text-muted mt-0.5">{activity.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
