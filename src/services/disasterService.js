const API_URL = "http://localhost:1337/api";

// Get all active disasters with images
export const getDisasters = async () => {
  try {
    const res = await fetch(
      `${API_URL}/disasters?populate=image&filters[statuss][$eq]=Active`
    );

    const json = await res.json();
    return json.data || [];
  } catch (error) {
    console.error("Error fetching disasters:", error);
    return [];
  }
};

// Get single disaster by ID
export const getDisasterById = async (id) => {
  try {
    const res = await fetch(
      `${API_URL}/disasters/${id}?populate=image`
    );

    const json = await res.json();
    return json.data || null;
  } catch (error) {
    console.error("Error fetching disaster:", error);
    return null;
  }
};
