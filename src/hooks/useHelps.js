import { useEffect, useState } from "react";
import { getHelps } from "../services/helpService";

export const useHelps = () => {

  const [helps, setHelps] = useState([]);

  useEffect(() => {
    getHelps().then(setHelps);
  }, []);

  return helps;
};