// src/data/mockData.js — Mock data for TAKSH demo

export const teachers = [
    {
        id: 1,
        name: "Ramesh Kumar",
        photo: null,
        initials: "RK",
        subjects: ["Mathematics", "Physics"],
        classes: ["Class 11", "Class 12", "JEE"],
        board: ["CBSE", "ICSE"],
        experience: 15,
        rating: 4.9,
        reviews: 142,
        students: 78,
        location: "South Delhi, Delhi",
        mode: ["Home Tuition", "Online"],
        timing: ["7–9 AM", "5–7 PM"],
        language: ["Hindi", "English"],
        verified: true,
        featured: true,
        bio: "Specializes in advanced calculus, mechanics, and JEE Mains/Advanced preparation with a 95% success rate.",
        qualification: "M.Sc Mathematics, Delhi University",
        teachingStyle: "Concept-first approach with regular problem-solving sessions and weekly tests.",
        certifications: ["JEE Advanced Trainer", "CBSE Expert Teacher"],
        about: "With 15 years of dedicated teaching experience, I have helped over 500 students secure admissions in top IITs and central universities. My focus is always on building strong conceptual foundations before tackling complex problems.",
        reviewsList: [
            { parent: "Mrs. Priya Sharma", rating: 5, date: "March 2026", text: "Excellent teacher! My son's Mathematics marks improved from 68% to 94% in just 4 months." },
            { parent: "Mr. Arun Verma", rating: 5, date: "February 2026", text: "Very patient, explains concepts clearly. Highly recommended for JEE preparation." },
            { parent: "Mrs. Kavita Singh", rating: 5, date: "January 2026", text: "My daughter cleared JEE Mains with 98 percentile. Ramesh sir's structured approach was the key." },
        ]
    },
    {
        id: 2,
        name: "Sunita Rao",
        photo: null,
        initials: "SR",
        subjects: ["Chemistry", "Biology"],
        classes: ["Class 11", "Class 12", "NEET"],
        board: ["CBSE"],
        experience: 10,
        rating: 4.8,
        reviews: 98,
        students: 55,
        location: "Dwarka, Delhi",
        mode: ["Home Tuition", "Institute"],
        timing: ["8–10 AM", "4–6 PM"],
        language: ["Hindi", "English"],
        verified: true,
        featured: true,
        bio: "Top-ranked NEET Biology & Chemistry tutor with a 90% selection rate in medical colleges.",
        qualification: "M.Sc Biochemistry, JNU",
        teachingStyle: "Diagram-based learning and daily MCQ practice for NEET success.",
        certifications: ["NEET Expert Trainer", "Counselling Professional"],
        about: "Passionate about the life sciences, I've guided hundreds of students into top medical colleges. I focus on visual learning and systematic answer-writing techniques.",
        reviewsList: [
            { parent: "Mr. Suresh Patel", rating: 5, date: "March 2026", text: "My daughter got into AIIMS! Sunita ma'am's Biology notes were exceptional." },
            { parent: "Mrs. Anjali Kumar", rating: 4, date: "February 2026", text: "Very thorough, knows how to motivate students. Loved the daily quizzes." },
        ]
    },
    {
        id: 3,
        name: "Vikram Singh",
        photo: null,
        initials: "VS",
        subjects: ["Physics", "Mathematics"],
        classes: ["Class 9", "Class 10", "Class 11"],
        board: ["CBSE", "ICSE", "IGCSE"],
        experience: 8,
        rating: 4.7,
        reviews: 76,
        students: 40,
        location: "Lajpat Nagar, Delhi",
        mode: ["Online"],
        timing: ["6–8 PM"],
        language: ["English"],
        verified: true,
        featured: false,
        bio: "Online physics and maths tutor with a systematic problem-solving approach for Classes 9–11.",
        qualification: "B.Tech IIT Delhi",
        teachingStyle: "Engineering mindset applied to school math and physics — focus on logical flow.",
        certifications: ["IIT Alumni Trainer"],
        about: "As an IIT Delhi graduate, I bring real engineering intuition to school physics and maths. My students consistently score above 95% in board examinations.",
        reviewsList: [
            { parent: "Mrs. Deepti Arora", rating: 5, date: "March 2026", text: "Vikram sir explains every concept with real-world analogies. Brilliant teacher!" },
        ]
    },
    {
        id: 4,
        name: "Meena Sharma",
        photo: null,
        initials: "MS",
        subjects: ["English", "Social Science"],
        classes: ["Class 6", "Class 7", "Class 8", "Class 9", "Class 10"],
        board: ["CBSE"],
        experience: 12,
        rating: 4.8,
        reviews: 110,
        students: 60,
        location: "Pitampura, Delhi",
        mode: ["Home Tuition", "Online"],
        timing: ["10 AM–12 PM", "3–5 PM"],
        language: ["Hindi", "English"],
        verified: true,
        featured: true,
        bio: "12+ years of experience in CBSE English and Social Science for middle and secondary school.",
        qualification: "M.A. English Literature, Delhi University",
        teachingStyle: "Reading comprehension, grammar, and essay writing through structured feedback.",
        certifications: ["CBSE Resource Teacher"],
        about: "I believe every student has the ability to master languages and history. My methodical approach to writing and comprehension has helped over 200 students score above 90%.",
        reviewsList: [
            { parent: "Mrs. Rekha Gupta", rating: 5, date: "February 2026", text: "My son's English writing improved dramatically. Great feedback on essays." },
        ]
    },
    {
        id: 5,
        name: "Ankit Joshi",
        photo: null,
        initials: "AJ",
        subjects: ["Mathematics", "Computer Science"],
        classes: ["Class 10", "Class 11", "Class 12"],
        board: ["CBSE", "ICSE"],
        experience: 6,
        rating: 4.6,
        reviews: 54,
        students: 32,
        location: "Rohini, Delhi",
        mode: ["Online", "Institute"],
        timing: ["7–9 PM"],
        language: ["Hindi", "English"],
        verified: false,
        featured: false,
        bio: "Young, energetic Math and CS teacher with a modern approach to coding and algorithm-based problem solving.",
        qualification: "B.E Computer Science, NSIT",
        teachingStyle: "Real-world coding projects and competitive programming methodology.",
        certifications: [],
        about: "I combine mathematics with modern computer science, helping students not just pass exams but develop analytical skills useful for life. My online sessions are interactive and project-driven.",
        reviewsList: [
            { parent: "Mr. Kapil Dev", rating: 4, date: "March 2026", text: "Ankit sir made programming concepts very clear. My daughter loves coding now." },
        ]
    },
    {
        id: 6,
        name: "Priyanka Reddy",
        photo: null,
        initials: "PR",
        subjects: ["Biology", "Chemistry"],
        classes: ["Class 8", "Class 9", "Class 10"],
        board: ["CBSE", "IGCSE"],
        experience: 7,
        rating: 4.7,
        reviews: 82,
        students: 45,
        location: "Noida Sector 62, UP",
        mode: ["Home Tuition"],
        timing: ["2–4 PM", "6–8 PM"],
        language: ["Hindi", "English", "Telugu"],
        verified: true,
        featured: false,
        bio: "Patient and thorough science teacher for middle and secondary school. Loves helping students who struggle with science.",
        qualification: "M.Sc Biology, Osmania University",
        teachingStyle: "Interactive lab-style demonstrations and mind maps for retention.",
        certifications: ["IGCSE Trained Educator"],
        about: "I specialize in bringing science alive through models, demonstrations, and visual techniques. Students who previously feared science end up loving it.",
        reviewsList: [
            { parent: "Mrs. Saraswati Reddy", rating: 5, date: "January 2026", text: "My son went from failing Biology to getting 88%. The turnaround was incredible." },
        ]
    }
];

export const testimonials = [
    { parent: "Mrs. Priya Sharma", city: "South Delhi", text: "TAKSH helped us find the perfect math teacher for our daughter in just 20 minutes. The verified profiles gave us complete confidence.", rating: 5 },
    { parent: "Mr. Suresh Patel", city: "Dwarka", text: "My son got into AIIMS! The NEET teacher we found through TAKSH was instrumental. Genuinely a life-changing platform.", rating: 5 },
    { parent: "Mrs. Rekha Gupta", city: "Pitampura", text: "So much easier than searching randomly. Professional profiles, real reviews, and easy contact. Highly recommended!", rating: 5 },
];

export const stats = [
    { value: "1,200+", label: "Verified Teachers" },
    { value: "15,000+", label: "Students Enrolled" },
    { value: "50+", label: "Cities Covered" },
    { value: "4.8★", label: "Average Rating" },
];

export const faqs = [
    { q: "How do I find a tuition teacher near me?", a: "Use the search bar on the homepage or the Search page. Enter your location, class, subject, and board. The platform shows you a matching list of verified, nearby teachers instantly." },
    { q: "How are teachers verified on TAKSH?", a: "Every teacher on TAKSH goes through a strict admin-approval process. We verify their identity, qualifications, and experience before creating their profile. Verified teachers show a green 'Verified' badge." },
    { q: "How does teacher onboarding work?", a: "Teachers apply by filling a detailed form with their qualifications, experience, subjects, batch timings, and a photo. The admin team reviews the application, and only after approval does the teacher receive login access to their dashboard." },
    { q: "Can I submit my requirement without calling a teacher?", a: "Yes! You can fill the Parent Requirement Form on the homepage with your name, number, class, subject, and timing preference. Your requirement goes to matched teachers and our admin team, who will connect you." },
    { q: "Are teacher notes and study materials secure?", a: "Yes. All learning materials are available exclusively inside the TAKSH platform. Students can read them in our protected in-app reader. Direct download, screenshot-only access, and sharing outside the platform are restricted." },
    { q: "Can a teacher self-register on TAKSH?", a: "No. Teachers cannot self-register and get access immediately. Every teacher goes through admin verification first. This ensures only qualified, background-checked professionals are visible on the platform." },
];

/* ── LOCALSTORAGE DB UTILITIES ── */

// Initialize LocalStorage with default teacher data if empty
export function initDB() {
    if (!localStorage.getItem('taksh_teachers')) {
        localStorage.setItem('taksh_teachers', JSON.stringify(teachers));
    }
    if (!localStorage.getItem('taksh_pending_teachers')) {
        localStorage.setItem('taksh_pending_teachers', JSON.stringify([]));
    }
    if (!localStorage.getItem('taksh_users')) {
        localStorage.setItem('taksh_users', JSON.stringify([
            { id: 'admin-1', role: 'admin', email: 'admin@taksh.in', password: 'admin', name: 'Super Admin' }
        ]));
    }
    if (!localStorage.getItem('taksh_parent_enquiries')) {
        localStorage.setItem('taksh_parent_enquiries', JSON.stringify([]));
    }
}

export function getUsers() {
    initDB();
    const data = localStorage.getItem('taksh_users');
    return data ? JSON.parse(data) : [];
}

export function generateUserCredential(role, name, email, refId) {
    let users = getUsers();
    const generatedEmail = email || `${name.toLowerCase().replace(/[^a-z0-9]/g, '')}${Date.now().toString().slice(-4)}@${role}.taksh.in`;
    const defaultPassword = 'password123';
    
    const newUser = {
        id: 'usr-' + Date.now(),
        role,
        email: generatedEmail,
        password: defaultPassword,
        name,
        refId
    };
    users.push(newUser);
    localStorage.setItem('taksh_users', JSON.stringify(users));
    return newUser;
}

export function authenticateUser(email, password) {
    const users = getUsers();
    return users.find(u => u.email === email && u.password === password) || null;
}

export function getTeacherProfile(id) {
    const teachers = getTeachers();
    return teachers.find(t => t.id == id) || null;
}

// Get all approved live teachers
export function getTeachers() {
    initDB();
    const data = localStorage.getItem('taksh_teachers');
    return data ? JSON.parse(data) : teachers;
}

// Get pending application queue for Admin
export function getPendingTeachers() {
    initDB();
    const data = localStorage.getItem('taksh_pending_teachers');
    return data ? JSON.parse(data) : [];
}

// Parent or Teacher submits application globally
export function submitTeacherApplication(formData) {
    const queue = getPendingTeachers();
    const newApp = {
        ...formData,
        id: 'TAPP-' + Date.now(),
        dateApplied: new Date().toISOString(),
        status: 'pending'
    };
    queue.push(newApp);
    localStorage.setItem('taksh_pending_teachers', JSON.stringify(queue));
    return newApp;
}

// Admin approves application
export function approveTeacherApplication(applicationId) {
    let queue = getPendingTeachers();
    const appIndex = queue.findIndex(a => a.id === applicationId);
    if (appIndex === -1) return false;

    const app = queue[appIndex];
    let liveTeachers = getTeachers();

    // Map the application form data into a real Teacher Profile
    const newTeacher = {
        id: Date.now(),
        name: app.name,
        photo: null,
        initials: app.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase(),
        subjects: Array.isArray(app.subjects) ? app.subjects : [app.subjects],
        classes: Array.isArray(app.classes) ? app.classes : [app.classes],
        board: ["CBSE"], // Default or extracted
        experience: Number(app.experience) || 0,
        rating: 5.0, // New teachers start at 5.0 base score
        reviews: 0,
        students: 0,
        location: app.location || "Online",
        mode: Array.isArray(app.mode) ? app.mode : ["Online"],
        timing: ["Flexible"],
        language: ["English", "Hindi"],
        verified: true, // Automatically verified by admin
        featured: false,
        bio: app.bio || "Enthusiastic new educator on TAKSH platform.",
        qualification: app.qualification || "Verified Degree",
        teachingStyle: "Modern interactive teaching methodology.",
        certifications: [],
        about: app.bio || "",
        reviewsList: []
    };

    liveTeachers.push(newTeacher);
    localStorage.setItem('taksh_teachers', JSON.stringify(liveTeachers));

    // Remove from queue
    queue.splice(appIndex, 1);
    localStorage.setItem('taksh_pending_teachers', JSON.stringify(queue));

    // Auto-generate instructor access credentials
    generateUserCredential('teacher', newTeacher.name, app.email, newTeacher.id);

    return newTeacher;
}

// Admin rejects application
export function rejectTeacherApplication(applicationId) {
    let queue = getPendingTeachers();
    queue = queue.filter(a => a.id !== applicationId);
    localStorage.setItem('taksh_pending_teachers', JSON.stringify(queue));
}

// Admin adds a teacher directly
export function addTeacher(teacherData) {
    let liveTeachers = getTeachers();
    const newTeacher = {
        id: Date.now(),
        ...teacherData,
        initials: teacherData.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase(),
        rating: teacherData.rating || 5.0,
        reviews: teacherData.reviews || 0,
        verified: true,
        featured: teacherData.featured || false,
        status: 'Active',
        dateAdded: new Date().toISOString()
    };
    liveTeachers.unshift(newTeacher);
    localStorage.setItem('taksh_teachers', JSON.stringify(liveTeachers));
    
    generateUserCredential('teacher', newTeacher.name, teacherData.email, newTeacher.id);
    
    return newTeacher;
}

// Admin updates a teacher
export function updateTeacher(id, updatedData) {
    let liveTeachers = getTeachers();
    const index = liveTeachers.findIndex(t => t.id === id);
    if (index !== -1) {
        liveTeachers[index] = { ...liveTeachers[index], ...updatedData };
        localStorage.setItem('taksh_teachers', JSON.stringify(liveTeachers));
        return liveTeachers[index];
    }
    return null;
}

// Admin deletes a teacher
export function deleteTeacher(id) {
    let liveTeachers = getTeachers();
    liveTeachers = liveTeachers.filter(t => t.id !== id);
    localStorage.setItem('taksh_teachers', JSON.stringify(liveTeachers));
    return true;
}

// Teacher enrolls a student
export function enrollStudent(teacherId, studentData) {
    // 1. Generate user credential for the student
    const studentUser = generateUserCredential('student', studentData.name, studentData.email, `std-${Date.now()}`);
    
    // In a real app we would save the student relations in a separate table.
    // For this mock, we'll store specific relations in a new localStorage key: taksh_student_relations
    let relations = [];
    try {
        relations = JSON.parse(localStorage.getItem('taksh_student_relations') || '[]');
    } catch(e) {}
    
    relations.push({
        id: `rel-${Date.now()}`,
        teacherId,
        studentId: studentUser.refId,
        studentName: studentData.name,
        class: studentData.class,
        subject: studentData.subject,
        enrolledDate: new Date().toISOString(),
        status: 'Active'
    });
    
    localStorage.setItem('taksh_student_relations', JSON.stringify(relations));
    
    return {
        ...studentUser,
        relationDetails: relations[relations.length - 1]
    };
}

export function getTeacherStudents(teacherId) {
    try {
        const relations = JSON.parse(localStorage.getItem('taksh_student_relations') || '[]');
        return relations.filter(r => r.teacherId == teacherId);
    } catch(e) {
        return [];
    }
}

// ==========================================
// PARENT ENQUIRIES API
// ==========================================

export function getParentEnquiries() {
    initDB();
    const data = localStorage.getItem('taksh_parent_enquiries');
    return data ? JSON.parse(data) : [];
}

export function submitParentEnquiry(enquiryData) {
    let enquiries = getParentEnquiries();
    
    const newEnquiry = {
        id: `enq-${Date.now()}`,
        date: new Date().toISOString(),
        status: 'new', // new, contact_attempted, resolved
        ...enquiryData
    };
    
    enquiries.unshift(newEnquiry); // Put newest first
    localStorage.setItem('taksh_parent_enquiries', JSON.stringify(enquiries));
    
    return newEnquiry;
}
