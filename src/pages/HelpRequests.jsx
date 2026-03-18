import { useEffect, useState } from "react";
import { getHelpRequests, volunteerHelp } from "../services/helpRequestService";

const HelpRequests = () => {

  const [requests, setRequests] = useState([]);
  const [selectedRequest, setSelectedRequest] = useState(null);

  useEffect(() => {

    const fetchRequests = async () => {
      try {
        const data = await getHelpRequests();
        setRequests(data || []);
      } catch (error) {
        console.error("Error fetching help requests:", error);
      }
    };

    fetchRequests();

  }, []);

  // volunteer helps the student
  const handleHelp = async (docId) => {

    try {

      await volunteerHelp(docId, "Neelaveni");

      const updatedRequest = requests.find(
        r => (r.documentId || r.id) === docId
      );

      // update UI immediately
      setRequests(prev =>
        prev.map(r =>
          (r.documentId || r.id) === docId
            ? { ...r, statuss: "Accepted", volunteerName: "Neelaveni" }
            : r
        )
      );

      // show popup
      setSelectedRequest({
        ...updatedRequest,
        statuss: "Accepted",
        volunteerName: "Neelaveni"
      });

    } catch (error) {
      console.error("Help error:", error);
    }

  };

  return (

    <div className="container py-5">

      <h2 className="mb-4">Help Requests</h2>

      <div className="row">

        {requests.length === 0 && (
          <p>No help requests available.</p>
        )}

        {requests.map(r => {

          const docId = r.documentId || r.id; // ✅ SAFE FIX

          return (

            <div className="col-md-4" key={docId}>

              <div className="card p-3 shadow-sm">

                <h5>{r.name}</h5>

                <p>{r.description}</p>

                <p><b>Category:</b> {r.category}</p>

                <small><b>Location:</b> {r.location}</small>

                {/* Show phone ONLY after accepting */}
                {r.statuss === "Accepted" && (
                  <p className="mt-2"><b>Phone:</b> {r.Phone_number}</p>
                )}

                {/* status badge */}
                <p className="mt-2">
                  <b>Status:</b>{" "}
                  <span
                    className={`badge ${
                      r.statuss === "Accepted" ? "bg-success" : "bg-warning"
                    }`}
                  >
                    {r.statuss}
                  </span>
                </p>

                <div className="mt-3">

                  <button
                    className={`btn ${
                      r.statuss === "Accepted"
                        ? "btn-secondary"
                        : "btn-success"
                    }`}
                    disabled={r.statuss === "Accepted"}
                    onClick={() => handleHelp(docId)}  // ✅ FIXED
                  >
                    {r.statuss === "Accepted" ? "Helped ✓" : "Help"}
                  </button>

                </div>

              </div>

            </div>

          );
        })}

      </div>

      {/* MODAL POPUP */}
      {selectedRequest && (
        <div className="modal show d-block" tabIndex="-1">
          <div className="modal-dialog">
            <div className="modal-content p-4">

              <h4 className="mb-3">🎉 You Accepted the Request!</h4>

              <p><b>Name:</b> {selectedRequest.name}</p>
              <p><b>Phone:</b> {selectedRequest.Phone_number}</p>

              <div className="mt-3">

                {/* Call */}
                <a
                  href={`tel:${selectedRequest.Phone_number}`}
                  className="btn btn-success me-2"
                >
                  📞 Call
                </a>

                {/* WhatsApp */}
                <a
                  href={`https://wa.me/91${selectedRequest.Phone_number}`}
                  className="btn btn-success"
                  target="_blank"
                  rel="noreferrer"
                >
                  💬 WhatsApp
                </a>

              </div>

              <button
                className="btn btn-secondary mt-4"
                onClick={() => setSelectedRequest(null)}
              >
                Close
              </button>

            </div>
          </div>
        </div>
      )}

    </div>

  );
};

export default HelpRequests;