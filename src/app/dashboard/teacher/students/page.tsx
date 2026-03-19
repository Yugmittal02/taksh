"use client";

import { useState } from "react";
import { mockStudents, type Student } from "@/lib/mock-data";

export default function StudentsPage() {
  const [students, setStudents] = useState<Student[]>(mockStudents);
  const [showAddForm, setShowAddForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [newStudent, setNewStudent] = useState({ name: "", parentPhone: "", parentName: "", className: "10th", subject: "Maths", board: "RBSE" as const, monthlyFee: "" });

  const filtered = students.filter(
    (s) =>
      s.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.className.includes(searchTerm) ||
      s.subject.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAdd = () => {
    if (!newStudent.name || !newStudent.parentPhone) return;
    const s: Student = {
      id: `s${students.length + 1}`,
      name: newStudent.name,
      className: newStudent.className,
      board: newStudent.board,
      subject: newStudent.subject,
      parentPhone: newStudent.parentPhone,
      parentName: newStudent.parentName,
      monthlyFee: parseInt(newStudent.monthlyFee) || 800,
      feeStatus: "Pending",
      joinDate: new Date().toISOString().split("T")[0],
      avatarColor: "bg-indigo-100 text-indigo-700",
    };
    setStudents([...students, s]);
    setShowAddForm(false);
    setNewStudent({ name: "", parentPhone: "", parentName: "", className: "10th", subject: "Maths", board: "RBSE", monthlyFee: "" });
  };

  return (
    <div>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
        <div>
          <h1 className="text-xl font-bold text-navy" style={{ fontFamily: "'Baloo 2', cursive" }}>
            Student Manager <span className="text-text-muted text-sm font-normal">(छात्र प्रबंधक)</span>
          </h1>
          <p className="text-xs text-text-muted">{students.length} students total</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => setShowAddForm(!showAddForm)} className="btn-saffron px-4 py-2 text-xs font-bold">
            + Student Add Karo
          </button>
        </div>
      </div>

      {/* Search */}
      <div className="mb-4">
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="🔍 Search by name, class, or subject..."
          className="w-full px-4 py-2.5 border border-border rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-saffron/20 focus:border-saffron"
        />
      </div>

      {/* Add Student Form */}
      {showAddForm && (
        <div className="card p-5 mb-4 border-l-4 border-l-saffron">
          <h3 className="text-sm font-bold text-navy mb-3">Naya Student Add Karo</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              type="text"
              value={newStudent.name}
              onChange={(e) => setNewStudent({ ...newStudent, name: e.target.value })}
              placeholder="Student ka naam"
              className="px-3 py-2 border border-border rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-saffron/20"
            />
            <input
              type="text"
              value={newStudent.parentPhone}
              onChange={(e) => setNewStudent({ ...newStudent, parentPhone: e.target.value })}
              placeholder="Parent phone (10 digits)"
              className="px-3 py-2 border border-border rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-saffron/20"
            />
            <input
              type="text"
              value={newStudent.parentName}
              onChange={(e) => setNewStudent({ ...newStudent, parentName: e.target.value })}
              placeholder="Parent ka naam"
              className="px-3 py-2 border border-border rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-saffron/20"
            />
            <select
              value={newStudent.className}
              onChange={(e) => setNewStudent({ ...newStudent, className: e.target.value })}
              className="px-3 py-2 border border-border rounded-lg text-xs bg-white focus:outline-none focus:ring-2 focus:ring-saffron/20"
            >
              {["6th", "7th", "8th", "9th", "10th", "11th", "12th"].map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
            <select
              value={newStudent.subject}
              onChange={(e) => setNewStudent({ ...newStudent, subject: e.target.value })}
              className="px-3 py-2 border border-border rounded-lg text-xs bg-white focus:outline-none focus:ring-2 focus:ring-saffron/20"
            >
              {["Maths", "Science", "Physics", "Chemistry", "Biology", "Hindi", "English"].map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
            <input
              type="number"
              value={newStudent.monthlyFee}
              onChange={(e) => setNewStudent({ ...newStudent, monthlyFee: e.target.value })}
              placeholder="Monthly Fee (₹)"
              className="px-3 py-2 border border-border rounded-lg text-xs focus:outline-none focus:ring-2 focus:ring-saffron/20"
            />
          </div>
          <div className="flex gap-2 mt-3">
            <button onClick={handleAdd} className="btn-saffron px-4 py-2 text-xs font-bold">
              Add ✓
            </button>
            <button onClick={() => setShowAddForm(false)} className="text-xs text-text-muted hover:text-navy">
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Students Table */}
      <div className="card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 border-b border-border">
                <th className="text-left px-4 py-3 text-xs font-semibold text-text-secondary">Student</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-text-secondary hidden sm:table-cell">Class</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-text-secondary hidden md:table-cell">Subject</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-text-secondary">Fee</th>
                <th className="text-left px-4 py-3 text-xs font-semibold text-text-secondary">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {filtered.map((student) => (
                <tr key={student.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2.5">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-bold ${student.avatarColor}`}>
                        {student.name.split(" ").map((n) => n[0]).join("")}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-navy">{student.name}</p>
                        <p className="text-[10px] text-text-muted sm:hidden">{student.className} • {student.subject}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-xs text-text-secondary hidden sm:table-cell">{student.className} ({student.board})</td>
                  <td className="px-4 py-3 text-xs text-text-secondary hidden md:table-cell">{student.subject}</td>
                  <td className="px-4 py-3 text-xs font-semibold text-navy">₹{student.monthlyFee}</td>
                  <td className="px-4 py-3">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      student.feeStatus === "Paid" ? "bg-green-100 text-green-700" :
                      student.feeStatus === "Pending" ? "bg-amber-100 text-amber-700" :
                      "bg-red-100 text-red-600"
                    }`}>
                      {student.feeStatus === "Paid" ? "✓ Paid" : student.feeStatus === "Pending" ? "⏳ Pending" : "⚠ Overdue"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && (
          <div className="text-center py-12">
            <p className="text-4xl mb-3">🎓</p>
            <p className="text-sm text-text-secondary font-medium">Koi student nahi mila</p>
            <p className="text-xs text-text-muted">Pehla student add karo! 🎓</p>
          </div>
        )}
      </div>
    </div>
  );
}
