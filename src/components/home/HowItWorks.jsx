const HowItWorks = () => {
  const steps = [
    {
      step: "01",
      title: "Choose a Cause",
      desc: "Browse verified causes, disaster relief efforts, or small help options.",
      icon: "🎯",
    },
    {
      step: "02",
      title: "Donate or Help",
      desc: "Contribute securely through donations or quick micro-help actions.",
      icon: "💝",
    },
    {
      step: "03",
      title: "Create Impact",
      desc: "Your support reaches people in need and creates real change.",
      icon: "🌱",
    },
  ];

  return (
    <section className="py-5" style={{ backgroundColor: "#f8fafc" }}>
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="fw-bold">How Sahayaa Works</h2>
          <p className="text-muted mt-2">
            A simple, transparent process to make helping easy and effective.
          </p>
        </div>

        <div className="row">
          {steps.map((item, index) => (
            <div className="col-md-4 mb-4" key={index}>
              <div className="card h-100 text-center border-0 shadow-sm">
                <div className="card-body p-4">
                  <div
                    className="rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
                    style={{
                      width: "60px",
                      height: "60px",
                      backgroundColor: "#e0f2fe",
                      fontSize: "28px",
                    }}
                  >
                    {item.icon}
                  </div>

                  <h6 className="text-primary fw-bold">
                    Step {item.step}
                  </h6>
                  <h5 className="fw-semibold mt-2">
                    {item.title}
                  </h5>
                  <p className="text-muted mt-2">
                    {item.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
