// src/data/constants.js

export const CLASSES = [
    'Class 1–5 (Primary)',
    'Class 6',
    'Class 7',
    'Class 8',
    'Class 9',
    'Class 10',
    'Class 11',
    'Class 12',
    'JEE / NEET'
];

export const ALL_SUBJECTS = [
    'Mathematics', 'Physics', 'Chemistry', 'Biology', 'Science', 'EVS',
    'English', 'Hindi', 'Sanskrit',
    'Social Science', 'History', 'Geography', 'Political Science',
    'Accountancy', 'Economics', 'Business Studies',
    'Computer Science', 'Information Practices'
];

// Mapping of classes to their relevant subjects
export const CLASS_SUBJECT_MAP = {
    'Class 1–5 (Primary)': ['Mathematics', 'English', 'EVS', 'Hindi'],
    'Class 6': ['Mathematics', 'Science', 'Social Science', 'English', 'Hindi', 'Sanskrit'],
    'Class 7': ['Mathematics', 'Science', 'Social Science', 'English', 'Hindi', 'Sanskrit'],
    'Class 8': ['Mathematics', 'Science', 'Social Science', 'English', 'Hindi', 'Sanskrit'],
    'Class 9': ['Mathematics', 'Science', 'Social Science', 'English', 'Hindi', 'Computer Science'],
    'Class 10': ['Mathematics', 'Science', 'Social Science', 'English', 'Hindi', 'Computer Science'],
    'Class 11': [
        'Physics', 'Chemistry', 'Mathematics', 'Biology',
        'Accountancy', 'Economics', 'Business Studies',
        'History', 'Geography', 'Political Science',
        'English', 'Computer Science', 'Information Practices'
    ],
    'Class 12': [
        'Physics', 'Chemistry', 'Mathematics', 'Biology',
        'Accountancy', 'Economics', 'Business Studies',
        'History', 'Geography', 'Political Science',
        'English', 'Computer Science', 'Information Practices'
    ],
    'JEE / NEET': ['Physics', 'Chemistry', 'Mathematics', 'Biology']
};

// Helper function to get subjects based on selected classes
// If multiple classes are selected (like in search filters), it returns the union of their subjects
export const getAvailableSubjects = (selectedClasses) => {
    if (!selectedClasses || selectedClasses.length === 0) return ALL_SUBJECTS;
    
    // Ensure it's an array
    const classesArray = Array.isArray(selectedClasses) ? selectedClasses : [selectedClasses];
    
    const subjectsSet = new Set();
    classesArray.forEach(cls => {
        const subjectsForClass = CLASS_SUBJECT_MAP[cls] || [];
        subjectsForClass.forEach(sub => subjectsSet.add(sub));
    });
    
    return Array.from(subjectsSet);
};
