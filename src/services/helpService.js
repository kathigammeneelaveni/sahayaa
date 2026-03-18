import axios from "axios";

const API = "http://localhost:1337/api/small-helps";

export const getHelps = async () => {
  const res = await axios.get(API);
  return res.data.data;
};