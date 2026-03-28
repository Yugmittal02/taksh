const API_URL = import.meta.env.VITE_API_BASE_URL || '/api';

// Helper to handle response throwing
async function handleResponse(res) {
    if (!res.ok) {
        const err = await res.json().catch(() => ({ message: res.statusText }));
        throw new Error(err.message || 'Error fetching data');
    }
    
    // Check if response is actually JSON (handles Vite's SPA fallback grabbing index.html)
    const contentType = res.headers.get("content-type");
    if (contentType && contentType.indexOf("application/json") !== -1) {
        return res.json();
    } else {
        throw new Error(`API returned an invalid response (HTML). Please configure your actual backend at ${API_URL}`);
    }
}

// ── AUTHENTICATION ──
export const loginUser = (credentials) => fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(credentials)
}).then(handleResponse);

// ── PUBLIC ──
export const uploadImage = (file) => {
    const formData = new FormData();
    formData.append('image', file);
    return fetch(`${API_URL}/upload`, { method: 'POST', body: formData }).then(handleResponse);
};
export const getPublicTeachers = () => fetch(`${API_URL}/teachers`).then(handleResponse);
export const getPublicTeacherById = (id) => fetch(`${API_URL}/teachers/${id}`).then(handleResponse);
export const createEnquiry = (data) => fetch(`${API_URL}/enquiries`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
}).then(handleResponse);

// ── TEACHER DASHBOARD ──
export const getTeacherProfile = (id) => fetch(`${API_URL}/teacher/profile/${id}`).then(handleResponse);
export const updateTeacherProfile = (id, data) => fetch(`${API_URL}/teacher/profile/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
}).then(handleResponse);
export const getTeacherStudents = (id) => fetch(`${API_URL}/teacher/${id}/students`).then(handleResponse);
export const enrollTeacherStudent = (id, data) => fetch(`${API_URL}/teacher/${id}/students`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
}).then(handleResponse);
export const getAttendance = (id, date) => fetch(`${API_URL}/teacher/${id}/attendance/${date}`).then(handleResponse);
export const saveAttendance = (id, data) => fetch(`${API_URL}/teacher/${id}/attendance`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
}).then(handleResponse);

// ── STUDENT DASHBOARD ──
export const getStudentProfile = (id) => fetch(`${API_URL}/student/profile/${id}`).then(handleResponse);

// ── SCHOOL DASHBOARD ──
export const getSchoolProfile = (id) => fetch(`${API_URL}/school/profile/${id}`).then(handleResponse);

// ── ADMIN: TEACHERS ──
export const getAdminTeachers = () => fetch(`${API_URL}/admin/teachers`).then(handleResponse);
export const getPendingTeachers = () => fetch(`${API_URL}/admin/teachers/pending`).then(handleResponse);
export const getAdminStudents = () => fetch(`${API_URL}/admin/students`).then(handleResponse);
export const deleteAdminStudent = (id) => fetch(`${API_URL}/admin/students/${id}`, { method: 'DELETE' }).then(handleResponse);
export const approveTeacher = (id) => fetch(`${API_URL}/admin/teachers/${id}/approve`, { method: 'POST' }).then(handleResponse);
export const rejectTeacher = (id) => fetch(`${API_URL}/admin/teachers/${id}/reject`, { method: 'POST' }).then(handleResponse);
export const addTeacher = (data) => fetch(`${API_URL}/admin/teachers`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
}).then(handleResponse);
export const updateTeacher = (id, data) => fetch(`${API_URL}/admin/teachers/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
}).then(handleResponse);
export const deleteTeacher = (id) => fetch(`${API_URL}/admin/teachers/${id}`, { method: 'DELETE' }).then(handleResponse);

// ── ADMIN: ENQUIRIES ──
export const getAdminEnquiries = () => fetch(`${API_URL}/admin/enquiries`).then(handleResponse);
export const updateEnquiryStatus = (id, status) => fetch(`${API_URL}/admin/enquiries/${id}/status`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status })
}).then(handleResponse);
export const deleteEnquiry = (id) => fetch(`${API_URL}/admin/enquiries/${id}`, { method: 'DELETE' }).then(handleResponse);

// ── ADMIN: ANALYTICS ──
export const getAdminAnalytics = () => fetch(`${API_URL}/admin/analytics/overview`).then(handleResponse);

// ── SYSTEM: ANNOUNCEMENTS ──
export const getActiveAnnouncements = () => fetch(`${API_URL}/admin/announcements`).then(handleResponse);
export const createAnnouncement = (data) => fetch(`${API_URL}/admin/announcements`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
}).then(handleResponse);
export const deleteAnnouncement = (id) => fetch(`${API_URL}/admin/announcements/${id}`, { method: 'DELETE' }).then(handleResponse);
export const getAdminSettings = () => fetch(`${API_URL}/admin/settings`).then(handleResponse);
export const updateAdminSettings = (data) => fetch(`${API_URL}/admin/settings`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
}).then(handleResponse);

// ── UMAMI API ──
export const getUmamiLiveStats = async () => {
    const umamiUrl = import.meta.env.VITE_UMAMI_API_URL;
    const websiteId = import.meta.env.VITE_UMAMI_WEBSITE_ID;
    const token = import.meta.env.VITE_UMAMI_TOKEN;

    if (!umamiUrl || !websiteId || !token) {
        throw new Error('Umami credentials not configured in env variables');
    }

    const res = await fetch(`${umamiUrl}/api/websites/${websiteId}/active`, {
        headers: { 'Authorization': `Bearer ${token}` }
    });
    return handleResponse(res);
};
