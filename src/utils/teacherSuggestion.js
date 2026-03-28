// src/utils/teacherSuggestion.js
// Suggests best teachers using DSA (filter, sort, scoring)

/**
 * Suggests best teachers based on city, area, subject, and other criteria.
 * @param {Array} teachers - List of teacher objects
 * @param {Object} criteria - { city, area, subject, minRating, minExp }
 * @returns {Array} Sorted teacher list
 */
export function suggestTeachers(teachers, criteria) {
  let filtered = teachers.filter(t => {
    const loc = (t.location || '').toLowerCase();
    const cityMatch = criteria.city ? loc.includes(criteria.city.toLowerCase()) : true;
    const areaMatch = criteria.area ? loc.includes(criteria.area.toLowerCase()) : true;
    const subjectMatch = criteria.subject ? t.subjects.map(s => s.toLowerCase()).includes(criteria.subject.toLowerCase()) : true;
    const ratingMatch = criteria.minRating ? t.rating >= criteria.minRating : true;
    const expMatch = criteria.minExp ? t.experience >= criteria.minExp : true;
    return cityMatch && areaMatch && subjectMatch && ratingMatch && expMatch;
  });

  // Score: rating*2 + experience + featured + verified
  filtered.forEach(t => {
    t._score = (t.rating || 0) * 2 + (t.experience || 0) + (t.featured ? 2 : 0) + (t.verified ? 1 : 0);
  });
  filtered.sort((a, b) => b._score - a._score);
  return filtered;
}
