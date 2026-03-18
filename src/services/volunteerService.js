const API_URL = "http://localhost:1337/api";

export const submitVolunteer = async (data) => {
  try {
    const res = await fetch(`${API_URL}/volunteer-requests`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ data }),
    });

    return res.json();
  } catch (error) {
    console.error("Volunteer submission error:", error);
  }
};
