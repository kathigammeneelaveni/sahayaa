import { useNavigate } from "react-router-dom";

const CTA = () => {

  const navigate = useNavigate();

  return (
    <section
      style={{
        background: "linear-gradient(135deg, #0f172a, #020617)",
      }}
      className="text-white py-5"
    >
      <div className="container">
        <div className="row align-items-center text-center text-md-start">

          {/* Left Content */}
          <div className="col-md-6 mb-4 mb-md-0">
            <h2 className="fw-bold mb-3">
              Together, We Can Make a Difference
            </h2>

            <p className="text-light">
              Every contribution — big or small — helps us reach people
              in urgent need and create real impact.
            </p>

            {/* Buttons */}
            <div className="mt-4 d-flex flex-column flex-sm-row justify-content-center justify-content-md-start gap-3">

              {/* Donate Button */}
              <button
                className="btn btn-primary btn-lg w-100 w-sm-auto"
                onClick={() => navigate("/donate")}
              >
                Donate Now
              </button>

              {/* Volunteer Button */}
              <button
                className="btn btn-outline-light btn-lg w-100 w-sm-auto"
                onClick={() => navigate("/small-helps")}
              >
                Become a Volunteer
              </button>

            </div>
          </div>

          {/* Right Content */}
          <div className="col-md-6">
            <div className="bg-dark p-4 rounded shadow-sm text-center text-md-start">

              <h5 className="fw-semibold mb-3">Contact & Connect</h5>

              <p className="mb-2">
                📧 <span className="ms-2">support@sahayaa.org</span>
              </p>

              <p className="mb-3">
                📞 <span className="ms-2">+91 9XXXXXXXXX</span>
              </p>

              <div className="d-flex flex-wrap justify-content-center justify-content-md-start gap-3 mt-3">
                <a href="#" className="text-white text-decoration-none">
                  🌐 Website
                </a>
                <a href="#" className="text-white text-decoration-none">
                  📸 Instagram
                </a>
                <a href="#" className="text-white text-decoration-none">
                  🐦 Twitter
                </a>
                <a href="#" className="text-white text-decoration-none">
                  📘 Facebook
                </a>
              </div>

            </div>
          </div>

        </div>

        {/* Bottom Line */}
        <div className="text-center mt-5 border-top pt-3 text-secondary small">
          © {new Date().getFullYear()} Sahayaa. All rights reserved.
        </div>
      </div>
    </section>
  );
};

export default CTA;