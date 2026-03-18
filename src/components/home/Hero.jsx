const Hero = () => {
  return (
    <section
      className="py-5"
      style={{
        background: "linear-gradient(120deg, #e8f3ff, #f9fbff)",
      }}
    >
      <div className="container">
        <div className="row align-items-center">

          {/* Left content */}
          <div className="col-md-6">
            <h1 className="fw-bold display-1 text-primary mb-3">
              Sahayaa
            </h1>

            <h2 className="fw-semibold display-6 mb-4">
              Help That Reaches When It Matters
            </h2>

            <p className="lead text-muted mb-4">
              Supporting disaster relief, urgent needs, and small acts of kindness
              that create real impact.
            </p>


            <div className="d-flex gap-4 text-muted">
              <span>✔ Verified Causes</span>
              <span>🔒 Secure Donations</span>
              <span>📊 Transparent Usage</span>
            </div>
          </div>

          {/* Right card */}
          <div className="col-md-6">
            <div
              className="bg-white rounded-4 shadow-lg p-4 ms-md-auto"
              style={{ maxWidth: "420px" }}
            >
              <h5 className="fw-bold mb-3 text-center">
                Why Sahayaa?
              </h5>

              <ul className="list-unstyled text-muted">
                <li className="mb-3">🤝 Immediate disaster response</li>
                <li className="mb-3">❤️ Small helps, big change</li>
                <li className="mb-3">🌍 Trusted & verified causes</li>
                <li>📌 Track your donations</li>
              </ul>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Hero;
