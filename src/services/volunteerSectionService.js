const API_URL = "http://localhost:1337/api";

export const getVolunteerSection = async () => {
  try {
    const res = await fetch(`${API_URL}/volunteer-sections`);
    const json = await res.json();
    return json.data?.[0] || null;
  } catch (error) {
    console.error("Error fetching volunteer section:", error);
    return null;
  }
};
