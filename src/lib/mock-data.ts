// ============================================
// MOCK DATA — Replace with real API/DB calls
// ============================================

export interface User {
  id: string;
  phone: string;
  name: string;
  role: "teacher" | "student" | "parent" | "admin";
}

export interface Student {
  id: string;
  name: string;
  className: string;
  board: "RBSE" | "CBSE";
  subject: string;
  parentPhone: string;
  parentName: string;
  monthlyFee: number;
  feeStatus: "Paid" | "Pending" | "Overdue";
  joinDate: string;
  avatarColor: string;
}

export interface AttendanceRecord {
  studentId: string;
  date: string;
  status: "present" | "absent" | "late";
}

export interface FeeRecord {
  id: string;
  studentId: string;
  studentName: string;
  month: string;
  amount: number;
  paidAmount: number;
  paidDate: string | null;
  method: "Cash" | "UPI" | "Online" | null;
  status: "Paid" | "Pending" | "Overdue";
}

export interface TeacherStats {
  totalStudents: number;
  pendingFees: number;
  todayAttendance: number;
  testsDue: number;
}

export interface Tutor {
  id: string;
  name: string;
  subject: string;
  classes: string;
  rating: number;
  reviews: number;
  location: string;
  fee: string;
  verified: boolean;
  avatar: string;
  color: string;
  bio: string;
  experience: string;
  board: string;
  timings: string;
}

// ------- Teacher Dashboard Mock Data -------

export const mockTeacherStats: TeacherStats = {
  totalStudents: 34,
  pendingFees: 18500,
  todayAttendance: 88,
  testsDue: 3,
};

const colors = [
  "bg-blue-100 text-blue-700",
  "bg-pink-100 text-pink-700",
  "bg-emerald-100 text-emerald-700",
  "bg-purple-100 text-purple-700",
  "bg-orange-100 text-orange-700",
  "bg-teal-100 text-teal-700",
  "bg-rose-100 text-rose-700",
  "bg-indigo-100 text-indigo-700",
];

export const mockStudents: Student[] = [
  { id: "s1", name: "Rahul Sharma", className: "10th", board: "RBSE", subject: "Maths", parentPhone: "9876543201", parentName: "Suresh Sharma", monthlyFee: 800, feeStatus: "Paid", joinDate: "2024-06-15", avatarColor: colors[0] },
  { id: "s2", name: "Priya Gupta", className: "10th", board: "RBSE", subject: "Maths", parentPhone: "9876543202", parentName: "Rakesh Gupta", monthlyFee: 800, feeStatus: "Pending", joinDate: "2024-07-01", avatarColor: colors[1] },
  { id: "s3", name: "Amit Kumar", className: "9th", board: "CBSE", subject: "Science", parentPhone: "9876543203", parentName: "Vijay Kumar", monthlyFee: 1000, feeStatus: "Overdue", joinDate: "2024-05-20", avatarColor: colors[2] },
  { id: "s4", name: "Neha Jain", className: "11th", board: "RBSE", subject: "Physics", parentPhone: "9876543204", parentName: "Mahesh Jain", monthlyFee: 1200, feeStatus: "Paid", joinDate: "2024-06-01", avatarColor: colors[3] },
  { id: "s5", name: "Vikash Singh", className: "12th", board: "CBSE", subject: "Chemistry", parentPhone: "9876543205", parentName: "Rajpal Singh", monthlyFee: 1200, feeStatus: "Paid", joinDate: "2024-04-10", avatarColor: colors[4] },
  { id: "s6", name: "Pooja Yadav", className: "10th", board: "RBSE", subject: "Maths", parentPhone: "9876543206", parentName: "Ramesh Yadav", monthlyFee: 800, feeStatus: "Pending", joinDate: "2024-08-01", avatarColor: colors[5] },
  { id: "s7", name: "Ravi Verma", className: "9th", board: "RBSE", subject: "Hindi", parentPhone: "9876543207", parentName: "Gopal Verma", monthlyFee: 600, feeStatus: "Paid", joinDate: "2024-06-20", avatarColor: colors[6] },
  { id: "s8", name: "Anjali Meena", className: "11th", board: "CBSE", subject: "Biology", parentPhone: "9876543208", parentName: "Lakhan Meena", monthlyFee: 1200, feeStatus: "Overdue", joinDate: "2024-05-01", avatarColor: colors[7] },
  { id: "s9", name: "Deepak Jat", className: "12th", board: "RBSE", subject: "Maths", parentPhone: "9876543209", parentName: "Hukam Jat", monthlyFee: 1000, feeStatus: "Paid", joinDate: "2024-03-15", avatarColor: colors[0] },
  { id: "s10", name: "Sunita Saini", className: "10th", board: "RBSE", subject: "English", parentPhone: "9876543210", parentName: "Mohan Saini", monthlyFee: 700, feeStatus: "Pending", joinDate: "2024-07-15", avatarColor: colors[1] },
];

// Today's attendance (some pre-filled)
export const mockTodayAttendance: AttendanceRecord[] = [
  { studentId: "s1", date: "2025-03-19", status: "present" },
  { studentId: "s2", date: "2025-03-19", status: "present" },
  { studentId: "s3", date: "2025-03-19", status: "absent" },
  { studentId: "s4", date: "2025-03-19", status: "present" },
  { studentId: "s5", date: "2025-03-19", status: "present" },
  { studentId: "s6", date: "2025-03-19", status: "late" },
  { studentId: "s7", date: "2025-03-19", status: "present" },
  { studentId: "s8", date: "2025-03-19", status: "absent" },
  { studentId: "s9", date: "2025-03-19", status: "present" },
  { studentId: "s10", date: "2025-03-19", status: "present" },
];

export const mockFeeRecords: FeeRecord[] = [
  { id: "f1", studentId: "s1", studentName: "Rahul Sharma", month: "March 2025", amount: 800, paidAmount: 800, paidDate: "2025-03-05", method: "UPI", status: "Paid" },
  { id: "f2", studentId: "s2", studentName: "Priya Gupta", month: "March 2025", amount: 800, paidAmount: 0, paidDate: null, method: null, status: "Pending" },
  { id: "f3", studentId: "s3", studentName: "Amit Kumar", month: "March 2025", amount: 1000, paidAmount: 0, paidDate: null, method: null, status: "Overdue" },
  { id: "f4", studentId: "s4", studentName: "Neha Jain", month: "March 2025", amount: 1200, paidAmount: 1200, paidDate: "2025-03-02", method: "Cash", status: "Paid" },
  { id: "f5", studentId: "s5", studentName: "Vikash Singh", month: "March 2025", amount: 1200, paidAmount: 1200, paidDate: "2025-03-01", method: "Online", status: "Paid" },
  { id: "f6", studentId: "s6", studentName: "Pooja Yadav", month: "March 2025", amount: 800, paidAmount: 0, paidDate: null, method: null, status: "Pending" },
  { id: "f7", studentId: "s7", studentName: "Ravi Verma", month: "March 2025", amount: 600, paidAmount: 600, paidDate: "2025-03-03", method: "UPI", status: "Paid" },
  { id: "f8", studentId: "s8", studentName: "Anjali Meena", month: "March 2025", amount: 1200, paidAmount: 500, paidDate: "2025-02-28", method: "Cash", status: "Overdue" },
  { id: "f9", studentId: "s9", studentName: "Deepak Jat", month: "March 2025", amount: 1000, paidAmount: 1000, paidDate: "2025-03-01", method: "UPI", status: "Paid" },
  { id: "f10", studentId: "s10", studentName: "Sunita Saini", month: "March 2025", amount: 700, paidAmount: 0, paidDate: null, method: null, status: "Pending" },
];

export const mockRecentActivity = [
  { text: "Rahul Sharma ne March ki fees ₹800 pay ki", time: "2 hours ago", type: "fee" },
  { text: "Amit Kumar aaj absent hai — parent ko alert bheja", time: "3 hours ago", type: "attendance" },
  { text: "Neha Jain ka Physics test score: 85/100", time: "Yesterday", type: "test" },
  { text: "Naya student Sunita Saini ko add kiya", time: "2 days ago", type: "student" },
  { text: "March ka fee reminder WhatsApp pe bheja — 6 parents ko", time: "3 days ago", type: "fee" },
];

// ------- Marketplace Mock Data -------

export const mockTutors: Tutor[] = [
  {
    id: "t1", name: "Rajesh Sharma Sir", subject: "Mathematics", classes: "Class 9-12", rating: 4.8, reviews: 42,
    location: "Nai Sadak, Bharatpur", fee: "₹800-1200/mo", verified: true, avatar: "RS", color: "bg-blue-100 text-blue-700",
    bio: "15 saal se Maths padha rahe hain. IIT foundation + RBSE Board specialist. 500+ students ka trust.", experience: "15 years",
    board: "RBSE, CBSE", timings: "Mon-Sat, 4PM-8PM"
  },
  {
    id: "t2", name: "Sunita Ma'am", subject: "Science (Physics + Chemistry)", classes: "Class 10-12", rating: 4.9, reviews: 67,
    location: "Kumher Gate, Bharatpur", fee: "₹1000-1500/mo", verified: true, avatar: "SM", color: "bg-pink-100 text-pink-700",
    bio: "M.Sc. Chemistry. 12 saal ka experience. Board exams mein toppers diye. Practical-based teaching.", experience: "12 years",
    board: "RBSE", timings: "Mon-Fri, 3PM-7PM"
  },
  {
    id: "t3", name: "Vikas Gupta Sir", subject: "English & Hindi", classes: "Class 6-10", rating: 4.7, reviews: 28,
    location: "Mathura Gate, Bharatpur", fee: "₹600-900/mo", verified: true, avatar: "VG", color: "bg-emerald-100 text-emerald-700",
    bio: "Language specialist. CBSE aur RBSE dono boards ke liye. Grammar + creative writing focus.", experience: "8 years",
    board: "CBSE, RBSE", timings: "Mon-Sat, 5PM-8PM"
  },
  {
    id: "t4", name: "Meena Agarwal Ma'am", subject: "Biology", classes: "Class 11-12", rating: 4.6, reviews: 19,
    location: "Lohapur, Bharatpur", fee: "₹1000-1400/mo", verified: false, avatar: "MA", color: "bg-purple-100 text-purple-700",
    bio: "NEET preparation specialist. Diagram-based teaching. Weekly tests aur doubt sessions.", experience: "10 years",
    board: "CBSE", timings: "Mon-Sat, 4PM-7PM"
  },
  {
    id: "t5", name: "Dinesh Verma Sir", subject: "Social Science", classes: "Class 6-10", rating: 4.5, reviews: 15,
    location: "Gandhi Nagar, Bharatpur", fee: "₹500-700/mo", verified: true, avatar: "DV", color: "bg-teal-100 text-teal-700",
    bio: "History, Geography, Civics — sab ek jagah. Map work aur diagram pe focus. RBSE specialist.", experience: "7 years",
    board: "RBSE", timings: "Tue-Sun, 3PM-6PM"
  },
  {
    id: "t6", name: "Aarti Kumari Ma'am", subject: "Mathematics", classes: "Class 6-8", rating: 4.8, reviews: 35,
    location: "Kaman Road, Bharatpur", fee: "₹500-700/mo", verified: true, avatar: "AK", color: "bg-orange-100 text-orange-700",
    bio: "Foundation maths. Fun aur easy tarike se padhati hoon. Weak students ko strong banane mein expert.", experience: "6 years",
    board: "RBSE, CBSE", timings: "Mon-Fri, 4PM-7PM"
  },
];

// ------- Admin Mock Data -------

export const mockAdminStats = {
  totalTeachers: 54,
  totalStudents: 1247,
  activeSubscriptions: 38,
  monthlyRevenue: 12600,
  citiesActive: 1,
  testsGenerated: 523,
  feesCollected: 1240000,
  pendingVerifications: 7,
};

export const mockPendingVerifications = [
  { id: "v1", teacherName: "Sanjay Kumawat", subject: "Maths", city: "Bharatpur", submitted: "2025-03-17", status: "pending" },
  { id: "v2", teacherName: "Rekha Bai", subject: "Hindi", city: "Bharatpur", submitted: "2025-03-16", status: "pending" },
  { id: "v3", teacherName: "Mohit Jain", subject: "Science", city: "Bharatpur", submitted: "2025-03-15", status: "pending" },
];
