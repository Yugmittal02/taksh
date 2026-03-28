import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { v2 as cloudinary } from 'cloudinary';
import multer from 'multer';
import nodemailer from 'nodemailer';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, '../.env') });

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET
});

const upload = multer({ storage: multer.memoryStorage() });

const app = express();
app.use(cors());

// Email Transporter for notifications
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});
app.use(express.json());

// --- MONGODB CONNECTION ---
const MONGODB_URI = process.env.MONGODB_URI;
if (!MONGODB_URI) {
    console.error("ERROR: MONGODB_URI is missing in .env");
    process.exit(1);
}

mongoose.connect(MONGODB_URI)
  .then(() => console.log('Successfully connected to MongoDB Cluster'))
  .catch((err) => console.error('MongoDB connection error:', err));

// --- MODELS ---
const teacherSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String },
    phone: { type: String },
    password: { type: String },
    photo: String,
    subjects: [String],
    classes: [String],
    location: String,
    experience: Number,
    rating: { type: Number, default: 5.0 },
    verified: { type: Boolean, default: false },
    students: { type: Number, default: 0 },
    logins: { type: Number, default: 0 },
    dateApplied: { type: Date, default: Date.now },
    bio: String,
    qualification: String,
    teachingStyle: String,
    certifications: [String],
    language: [String],
    board: [String],
    mode: [String],
    timing: [String]
});
const Teacher = mongoose.model('Teacher', teacherSchema);

const enquirySchema = new mongoose.Schema({
    name: String,
    date: { type: Date, default: Date.now },
    location: String,
    status: { type: String, default: 'new' },
    mobile: String,
    cls: String,
    subject: String,
    timing: String,
    requirement: String,
    teacherId: { type: mongoose.Schema.Types.ObjectId, ref: 'Teacher' }
});
const Enquiry = mongoose.model('Enquiry', enquirySchema);

const announcementSchema = new mongoose.Schema({
    title: { type: String, required: true },
    targetAudience: { type: String, required: true },
    message: { type: String, required: true },
    date: { type: Date, default: Date.now }
});
const Announcement = mongoose.model('Announcement', announcementSchema);

const studentSchema = new mongoose.Schema({ 
    studentName: String, 
    email: String,
    class: String,
    subject: String,
    password: String,
    coachId: { type: mongoose.Schema.Types.ObjectId, ref: 'Teacher' },
    dateJoined: { type: Date, default: Date.now } 
});
const Student = mongoose.model('Student', studentSchema);

const schoolSchema = new mongoose.Schema({ 
    name: String, 
    email: String,
    verified: { type: Boolean, default: true }, 
    dateJoined: { type: Date, default: Date.now } 
});
const School = mongoose.model('School', schoolSchema);

const attendanceSchema = new mongoose.Schema({
    teacherId: { type: mongoose.Schema.Types.ObjectId, ref: 'Teacher' },
    date: { type: String, required: true }, // e.g. YYYY-MM-DD
    records: [{
        studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Student' },
        present: Boolean
    }]
});
const Attendance = mongoose.model('Attendance', attendanceSchema);

const platformSettingsSchema = new mongoose.Schema({
    allowTeacherRegistration: { type: Boolean, default: true },
    maintenanceMode: { type: Boolean, default: false },
    lastUpdated: { type: Date, default: Date.now }
});
const PlatformSettings = mongoose.model('PlatformSettings', platformSettingsSchema);

// --- ROUTES ---
app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

// ── AUTHENTICATION ──
app.post('/api/auth/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) return res.status(400).json({ error: 'Email and password required' });

        // 1. Admin shortcut
        if (email === 'admin@taksh.com' && password === 'admin123') {
            return res.json({ success: true, user: { role: 'admin', name: 'Super Admin', email } });
        }

        // 2. Check Student
        const student = await Student.findOne({ email });
        if (student && student.password === password) {
            return res.json({ success: true, user: { refId: student._id, role: 'student', name: student.studentName, email } });
        }

        // 3. Check Teacher
        const teacher = await Teacher.findOne({ email: new RegExp('^' + email + '$', 'i') });
        if (teacher && teacher.verified) {
            if (teacher.password && teacher.password !== password) {
                return res.status(401).json({ success: false, error: 'Invalid email or password' });
            }
            teacher.logins = (teacher.logins || 0) + 1;
            await teacher.save();
            return res.json({ success: true, user: { refId: teacher._id, role: 'teacher', name: teacher.name, email } });
        }

        // 4. Check School (Password bypass for demo)
        const school = await School.findOne({ email });
        if (school) {
            return res.json({ success: true, user: { refId: school._id, role: 'school', name: school.name, email } });
        }

        res.status(401).json({ success: false, error: 'Invalid email or password' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// ── UPLOADS ──
app.post('/api/upload', upload.single('image'), async (req, res) => {
    try {
        if (!req.file) return res.status(400).json({ error: 'No image provided' });
        
        // Convert buffer to Base64 string
        const b64 = Buffer.from(req.file.buffer).toString('base64');
        let dataURI = "data:" + req.file.mimetype + ";base64," + b64;
        
        const result = await cloudinary.uploader.upload(dataURI, {
            folder: 'taksh_profiles',
            resource_type: 'auto'
        });
        
        res.json({ url: result.secure_url });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Error uploading to Cloudinary' });
    }
});

// ── TEACHERS ──
app.get('/api/admin/teachers', async (req, res) => {
    try {
        const teachers = await Teacher.find({ verified: true }).sort('-dateApplied');
        res.json(teachers);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.get('/api/admin/teachers/pending', async (req, res) => {
    try {
        const apps = await Teacher.find({ verified: false }).sort('-dateApplied');
        res.json(apps);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

// ── ADMIN: STUDENTS ──
app.get('/api/admin/students', async (req, res) => {
    try {
        const students = await Student.find().populate('coachId', 'name').sort('-dateJoined');
        res.json(students);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.delete('/api/admin/students/:id', async (req, res) => {
    try {
        await Student.findByIdAndDelete(req.params.id);
        res.json({ message: 'Deleted student' });
    } catch (err) { res.status(400).json({ error: err.message }); }
});

app.post('/api/admin/teachers', async (req, res) => {
    try {
        const newT = new Teacher(req.body);
        await newT.save();
        res.status(201).json(newT);
    } catch (err) { res.status(400).json({ error: err.message }); }
});

app.put('/api/admin/teachers/:id', async (req, res) => {
    try {
        const updated = await Teacher.findByIdAndUpdate(req.params.id, req.body, { new: true });
        res.json(updated);
    } catch (err) { res.status(400).json({ error: err.message }); }
});

app.post('/api/admin/teachers/:id/approve', async (req, res) => {
    try {
        const t = await Teacher.findByIdAndUpdate(req.params.id, { verified: true }, { new: true });
        res.json(t);
    } catch (err) { res.status(400).json({ error: err.message }); }
});

app.post('/api/admin/teachers/:id/reject', async (req, res) => {
    try {
        await Teacher.findByIdAndDelete(req.params.id);
        res.json({ message: 'Rejected' });
    } catch (err) { res.status(400).json({ error: err.message }); }
});

app.delete('/api/admin/teachers/:id', async (req, res) => {
    try {
        await Teacher.findByIdAndDelete(req.params.id);
        res.json({ message: 'Deleted' });
    } catch (err) { res.status(400).json({ error: err.message }); }
});

// ── ENQUIRIES ──
app.get('/api/admin/enquiries', async (req, res) => {
    try {
        const enqs = await Enquiry.find().populate('teacherId', 'name').sort('-date');
        res.json(enqs);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.put('/api/admin/enquiries/:id/status', async (req, res) => {
    try {
        const updated = await Enquiry.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
        res.json(updated);
    } catch (err) { res.status(400).json({ error: err.message }); }
});

app.delete('/api/admin/enquiries/:id', async (req, res) => {
    try {
        await Enquiry.findByIdAndDelete(req.params.id);
        res.json({ message: 'Deleted enquiry' });
    } catch (err) { res.status(400).json({ error: err.message }); }
});

app.post('/api/admin/enquiries', async (req, res) => {
    try {
        const e = new Enquiry(req.body);
        await e.save();

        if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
            try {
                await transporter.sendMail({
                    from: `"TAKSH Leads" <${process.env.EMAIL_USER}>`,
                    to: process.env.EMAIL_USER,
                    subject: `New Lead: ${e.subject} details from ${e.name}`,
                    html: `
                        <h2>You have a new Parent Enquiry!</h2>
                        <ul style="font-size: 16px;">
                            <li><strong>Parent Name:</strong> ${e.name}</li>
                            <li><strong>Contact:</strong> ${e.phone || e.mobile}</li>
                            <li><strong>Requirement:</strong> Class ${e.cls} - ${e.subject}</li>
                            <li><strong>Location:</strong> ${e.location || 'Not provided'}</li>
                            <li><strong>Additional Notes:</strong> ${e.requirement || e.notes || 'None'}</li>
                        </ul>
                        <br/>
                        <a href="http://localhost:5173/admin" style="background:var(--primary);color:#fff;padding:10px 20px;text-decoration:none;border-radius:6px;">Log in to Platform to manage</a>
                    `
                });
                console.log(`[Email] Notification safely delivered to admin`);
            } catch (mailErr) {
                console.error(`[Email] Failed to deliver:`, mailErr.message);
            }
        } else {
            console.log(`[Email] Alert skipped successfully. (No EMAIL_USER or EMAIL_PASS in .env)`);
        }

        res.status(201).json(e);
    } catch (err) { res.status(400).json({ error: err.message }); }
});

// ── ANNOUNCEMENTS ──
app.get('/api/admin/announcements', async (req, res) => {
    try {
        const anns = await Announcement.find().sort('-date');
        res.json(anns);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.post('/api/admin/announcements', async (req, res) => {
    try {
        const a = new Announcement(req.body);
        await a.save();
        res.status(201).json(a);
    } catch (err) { res.status(400).json({ error: err.message }); }
});

app.delete('/api/admin/announcements/:id', async (req, res) => {
    try {
        await Announcement.findByIdAndDelete(req.params.id);
        res.json({ message: 'Deleted announcement' });
    } catch (err) { res.status(400).json({ error: err.message }); }
});

// ── PUBLIC: TEACHERS ──
app.get('/api/teachers', async (req, res) => {
    try {
        // Only return verified teachers to the public portal
        const teachers = await Teacher.find({ verified: true }).sort({ rating: -1, experience: -1 });
        res.json(teachers);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: err.message });
    }
});

app.get('/api/teachers/:id', async (req, res) => {
    try {
        const teacher = await Teacher.findById(req.params.id);
        if (!teacher) return res.status(404).json({ error: 'Teacher not found' });
        res.json(teacher);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: err.message });
    }
});

// ── PUBLIC: ENQUIRIES ──
app.post('/api/enquiries', async (req, res) => {
    try {
        const newEq = new Enquiry(req.body);
        const saved = await newEq.save();
        res.status(201).json(saved);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: err.message });
    }
});

// ── TEACHER DASHBOARD ──
app.get('/api/teacher/profile/:id', async (req, res) => {
    try {
        let teacher;
        if (req.params.id === 'teacher-1' || req.params.id.length < 24) {
            teacher = await Teacher.findOne({ verified: true });
        } else {
            teacher = await Teacher.findById(req.params.id);
        }
        if (!teacher) return res.status(404).json({ error: 'Teacher not found' });
        res.json(teacher);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.put('/api/teacher/profile/:id', async (req, res) => {
    try {
        let teacherId = req.params.id;
        if (teacherId === 'teacher-1' || teacherId.length < 24) {
            const t = await Teacher.findOne({ verified: true });
            if (t) teacherId = t._id.toString();
        }
        const updated = await Teacher.findByIdAndUpdate(teacherId, req.body, { new: true });
        res.json(updated);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

app.get('/api/teacher/:id/students', async (req, res) => {
    try {
        let teacherId = req.params.id;
        if (teacherId === 'teacher-1') {
            const t = await Teacher.findOne({ verified: true });
            if (t) teacherId = t._id.toString();
        }
        const students = await Student.find({ coachId: teacherId }).sort({ createdAt: -1 });
        res.json(students);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.post('/api/teacher/:id/students', async (req, res) => {
    try {
        let teacherId = req.params.id;
        if (teacherId === 'teacher-1') {
            const t = await Teacher.findOne({ verified: true });
            if (t) teacherId = t._id.toString();
        }
        
        // Generate password from frontend data
        const prefix = req.body.name ? req.body.name.split(' ')[0].toLowerCase() : 'student';
        const pass = `${prefix}@2024`;
        
        const newStudent = new Student({
            ...req.body,
            studentName: req.body.name,
            class: req.body.class,
            password: pass,
            coachId: teacherId
        });
        const saved = await newStudent.save();
        res.status(201).json(saved);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get('/api/teacher/:id/attendance/:date', async (req, res) => {
    try {
        let teacherId = req.params.id;
        if (teacherId === 'teacher-1') {
            const t = await Teacher.findOne({ verified: true });
            if (t) teacherId = t._id.toString();
        }
        const attendance = await Attendance.findOne({ teacherId, date: req.params.date });
        res.json(attendance || { records: [] });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.post('/api/teacher/:id/attendance', async (req, res) => {
    try {
        let teacherId = req.params.id;
        if (teacherId === 'teacher-1') {
            const t = await Teacher.findOne({ verified: true });
            if (t) teacherId = t._id.toString();
        }
        const { date, records } = req.body;
        
        let attendance = await Attendance.findOne({ teacherId, date });
        if (attendance) {
            attendance.records = records;
            await attendance.save();
        } else {
            attendance = new Attendance({ teacherId, date, records });
            await attendance.save();
        }
        res.json(attendance);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// ── STUDENT DASHBOARD ──
app.get('/api/student/profile/:id', async (req, res) => {
    try {
        let student;
        if (req.params.id === 'student-1' || req.params.id.length < 24) {
            student = await Student.findOne().populate('coachId', 'name subjects');
        } else {
            student = await Student.findById(req.params.id).populate('coachId', 'name subjects');
        }
        if (!student) return res.status(404).json({ error: 'Student not found' });
        res.json(student);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// ── SCHOOL DASHBOARD ──
app.get('/api/school/profile/:id', async (req, res) => {
    try {
        let school;
        if (req.params.id === 'school-1' || req.params.id.length < 24) {
            school = await School.findOne();
            if (!school) {
                school = new School({ name: 'Delhi Public School' });
                await school.save();
            }
        } else {
            school = await School.findById(req.params.id);
        }
        
        const totalStudents = await Student.countDocuments();
        const totalTeachers = await Teacher.countDocuments({ verified: true });
        
        res.json({
            profile: school,
            stats: { 
                students: totalStudents || 850, 
                teachers: totalTeachers || 42, 
                batches: 18, 
                attendance: 94 
            }
        });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// ── ADMIN: SETTINGS ──
app.get('/api/admin/settings', async (req, res) => {
    try {
        let settings = await PlatformSettings.findOne();
        if (!settings) {
            settings = new PlatformSettings();
            await settings.save();
        }
        res.json(settings);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.put('/api/admin/settings', async (req, res) => {
    try {
        const settings = await PlatformSettings.findOneAndUpdate({}, req.body, { new: true, upsert: true });
        res.json(settings);
    } catch (err) { res.status(400).json({ error: err.message }); }
});

// ── ADMIN: ANALYTICS ──
app.get('/api/admin/analytics/overview', async (req, res) => {
    try {
        const totalEnquiries = await Enquiry.countDocuments();
        const totalStudents = await Student.countDocuments();
        const partnerSchools = await School.countDocuments({ verified: true });
        
        const allTeachers = await Teacher.find({ verified: true });
        const teacherViews = allTeachers.reduce((sum, t) => sum + (t.logins || 0), 0);
        
        res.json({
            platformVisits: teacherViews * 3 + totalEnquiries * 5,
            searchSessions: teacherViews * 2,
            teacherViews: teacherViews,
            enquiriesSent: totalEnquiries,
            totalStudents,
            partnerSchools
        });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));
