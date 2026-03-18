import axios from "axios";

const API = "http://localhost:1337/api/help-requests";

// Get all help requests
export const getHelpRequests = async () => {
  const res = await axios.get(API);
  return res.data.data;
};

// Create help request
export const createHelpRequest = async (data) => {
  const res = await axios.post(API, { data });
  return res.data;
};

// Volunteer
export const volunteerHelp = async (id, volunteerName) => {

  const res = await axios.put(`${API}/${id}`, {
    data: {
      volunteerName: volunteerName,
      statuss: "Accepted"
    }
  });

  return res.data;
};