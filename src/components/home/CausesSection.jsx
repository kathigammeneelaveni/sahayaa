const CausesSection = () => {
  return (
    <section className="container my-5">
      <h2 className="fw-bold mb-4">Ongoing Causes</h2>

      <div className="row">
        {[1, 2, 3].map((_, i) => (
          <div className="col-md-4 mb-4" key={i}>
            <div className="card h-100">
              <div className="card-body">
                <h5>Support Child Education</h5>
                <p>
                  Help children access quality education and learning resources.
                </p>
                <button className="btn btn-outline-primary">
                  View Cause
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CausesSection;
