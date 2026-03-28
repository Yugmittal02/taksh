// src/utils/rapidapi.js
// Utility for location autocomplete using RapidAPI (GeoDB Cities API)

const RAPIDAPI_KEY = "956225f7cbmshf28ec270979670fp1ea505jsnf8262acec84a";
const BASE_URL = "https://wft-geo-db.p.rapidapi.com/v1/geo/cities";

const FALLBACK_CITIES = [
  "Delhi", "Mumbai", "Bengaluru", "Hyderabad", "Ahmedabad", "Chennai", "Kolkata", "Surat", "Pune", "Jaipur",
  "Lucknow", "Kanpur", "Nagpur", "Indore", "Thane", "Bhopal", "Visakhapatnam", "Patna", "Vadodara", "Ghaziabad",
  "Ludhiana", "Agra", "Nashik", "Faridabad", "Meerut", "Rajkot", "Varanasi", "Srinagar", "Aurangabad", "Dhanbad",
  "Amritsar", "Navi Mumbai", "Allahabad", "Ranchi", "Howrah", "Coimbatore", "Jabalpur", "Gwalior", "Vijayawada",
  "Jodhpur", "Madurai", "Raipur", "Kota", "Guwahati", "Chandigarh", "Solapur", "Hubballi-Dharwad", "Tiruchirappalli",
  "Jalandhar", "Bhubaneswar", "Salem", "Jalgaon", "Jaisalmer", "Jamnagar", "Jhansi", "Jalna"
];

const getFallbackCities = (query) => {
  const q = query.toLowerCase();
  return FALLBACK_CITIES.filter(c => c.toLowerCase().startsWith(q)).slice(0, 5);
};

/**
 * Fetch city suggestions from RapidAPI GeoDB Cities
 * @param {string} query - City name prefix
 * @returns {Promise<Array>} List of city names
 */
export async function fetchCitySuggestions(query) {
  if (!query) return [];
  const url = `${BASE_URL}?namePrefix=${encodeURIComponent(query)}&limit=5&sort=-population`;
  
  try {
    const res = await fetch(url, {
      headers: {
        "X-RapidAPI-Key": RAPIDAPI_KEY,
        "X-RapidAPI-Host": "wft-geo-db.p.rapidapi.com"
      }
    });
    if (!res.ok) return getFallbackCities(query);
    const data = await res.json();
    return data.data && data.data.length > 0 ? data.data.map(c => c.city) : getFallbackCities(query);
  } catch (err) {
    // Return fallback list gracefully on DNS blocks (ERR_NAME_NOT_RESOLVED) or offline modes
    return getFallbackCities(query);
  }
}

/**
 * Fetch area suggestions (using city as context, fallback to city search)
 * @param {string} city - City name
 * @param {string} query - Area/region prefix
 * @returns {Promise<Array>} List of area names
 */
export async function fetchAreaSuggestions(city, query) {
  // GeoDB does not provide area-level granularity, so fallback to city search
  if (!query) return [];
  return fetchCitySuggestions(query);
}
