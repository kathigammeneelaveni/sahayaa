import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { volunteerHelp } from "../services/helpRequestService";
import axios from "axios";

const HelpRequestDetails = () => {

  const { id } = useParams();
  const [request, setRequest] = useState(null);

  useEffect(() => {

    const fetchRequest = async () => {
      try {

        const res = await axios.get(`http://localhost:1337/api/help-requests/${id}`);

        setRequest(res.data.data);

      } catch (error) {
        console.error("Error fetching request:", error);
      }
    };

    fetchRequest();

  }, [id]);

  if (!request) return <p className="text-center mt-5">Loading...</p>;

  const handleVolunteer = async () => {

    try {

      await volunteerHelp(id, "Neelaveni");

      alert(`Contact Student:

Name: ${request.name}
Email: ${request.email}`);

      // update UI
      setRequest({
        ...request,
        statuss: "Accepted",
        volunteerName: "Neelaveni"
      });

    } catch (error) {
      console.error("Volunteer error:", error);
    }

  };

  return (

    <div className="container py-5">

      <h2 className="mb-4">Student Help Request</h2>

      <div className="card p-4 shadow">

        <h4>{request.name}</h4>

        <p><b>Category:</b> {request.category}</p>

        <p><b>Description:</b> {request.description}</p>

        <p><b>Location:</b> {request.location}</p>

        <p><b>Email:</b> {request.email}</p>

        <p><b>Status:</b> {request.statuss}</p>

        <button
          className="btn btn-success mt-3"
          disabled={request.statuss === "Accepted"}
          onClick={handleVolunteer}
        >
          {request.statuss === "Accepted" ? "Accepted" : "Accept & Contact"}
        </button>

      </div>

    </div>

  );
};

export default HelpRequestDetails;