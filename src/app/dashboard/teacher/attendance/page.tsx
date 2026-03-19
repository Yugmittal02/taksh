"use client";

import { useState } from "react";
import { mockStudents, mockTodayAttendance } from "@/lib/mock-data";

type AttendanceStatus = "present" | "absent" | "late";

export default function AttendancePage() {
  const [attendance, setAttendance] = useState<Record<string, AttendanceStatus>>(() => {
    const initial: Record<string, AttendanceStatus> = {};
    mockTodayAttendance.forEach((a) => {
      initial[a.studentId] = a.status;
    });
    return initial;
  });
  const [saved, setSaved] = useState(false);

  const toggleStatus = (studentId: string) => {
    const current = attendance[studentId] || "present";
    const next: AttendanceStatus = current === "present" ? "absent" : current === "absent" ? "late" : "present";
    setAttendance({ ...attendance, [studentId]: next });
    setSaved(false);
  };

  const markAllPresent = () => {
    const all: Record<string, AttendanceStatus> = {};
    mockStudents.forEach((s) => { all[s.id] = "present"; });
    setAttendance(all);
    setSaved(false);
  };

  const saveAttendance = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const presentCount = Object.values(attendance).filter((s) => s === "present").length;
  const absentCount = Object.values(attendance).filter((s) => s === "absent").length;
  const lateCount = Object.values(attendance).filter((s) => s === "late").length;
  const todayDate = new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" });

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <h1 className="text-xl font-bold text-navy" style={{ fontFamily: "'Baloo 2', cursive" }}>
            Attendance <span className="text-text-muted text-sm font-normal">(उपस्थिति)</span>
          </h1>
          <p className="text-xs text-text-muted">{todayDate}</p>
        </div>
        <div className="flex gap-2">
          <button onClick={markAllPresent} className="btn-outline px-3 py-2 text-xs font-bold">
            ✓ Sabhi Present
          </button>
          <button onClick={saveAttendance} className="btn-saffron px-4 py-2 text-xs font-bold">
            {saved ? "✓ Saved!" : "Save Karo"}
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-3 mb-5">
        <div className="card p-3 text-center">
          <p className="text-lg font-bold text-green-600">{presentCount}</p>
          <p className="text-[10px] text-text-muted">Present ✓</p>
        </div>
        <div className="card p-3 text-center">
          <p className="text-lg font-bold text-red-500">{absentCount}</p>
          <p className="text-[10px] text-text-muted">Absent ✗</p>
        </div>
        <div className="card p-3 text-center">
          <p className="text-lg font-bold text-amber-500">{lateCount}</p>
          <p className="text-[10px] text-text-muted">Late ⏱</p>
        </div>
      </div>

      {/* Success message */}
      {saved && (
        <div className="bg-green-50 border border-green-200 text-green-700 text-xs font-medium px-4 py-3 rounded-xl mb-4 flex items-center gap-2">
          <span className="text-base">✅</span>
          Wah! Attendance save ho gayi. Absent students ke parents ko alert bhi bhej diya!
        </div>
      )}

      {/* Student list */}
      <div className="card overflow-hidden">
        <div className="divide-y divide-border">
          {mockStudents.map((student) => {
            const status = attendance[student.id] || "present";
            return (
              <div
                key={student.id}
                className="flex items-center justify-between px-4 py-3 hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className={`w-9 h-9 rounded-full flex items-center justify-center text-[10px] font-bold ${student.avatarColor}`}>
                    {student.name.split(" ").map((n) => n[0]).join("")}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-navy">{student.name}</p>
                    <p className="text-[10px] text-text-muted">{student.className} • {student.subject}</p>
                  </div>
                </div>

                <button
                  onClick={() => toggleStatus(student.id)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                    status === "present"
                      ? "bg-green-100 text-green-700 hover:bg-green-200"
                      : status === "absent"
                      ? "bg-red-100 text-red-600 hover:bg-red-200"
                      : "bg-amber-100 text-amber-700 hover:bg-amber-200"
                  }`}
                >
                  {status === "present" ? "✓ Present" : status === "absent" ? "✗ Absent" : "⏱ Late"}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Offline badge */}
      <div className="mt-4 flex items-center justify-center gap-2 text-xs text-text-muted">
        <div className="w-2 h-2 bg-green-400 rounded-full" />
        Online — Auto-saving
        <span className="text-[10px]">(यह ऑफ़लाइन भी काम करेगा)</span>
      </div>
    </div>
  );
}
