import { useEffect, useState } from "react";

const DonationForm = ({ selectedAmount, disaster }) => {
  const [amount, setAmount] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    if (selectedAmount) {
      setAmount(selectedAmount);
    }
  }, [selectedAmount]);

  const handlePayment = async (e) => {
    e.preventDefault(); // prevent page reload

    if (!amount) {
      alert("Please enter donation amount");
      return;
    }

    // 1️⃣ Create order from backend
    const response = await fetch("http://localhost:1337/api/create-order", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ amount: Number(amount) }),
    });

    const order = await response.json();

    // 2️⃣ Razorpay options
    const options = {
      key: "rzp_test_SFgWHXmKb36NHf", // replace with your test key
      amount: order.amount,
      currency: "INR",
      name: "Sahayaa Donation",
      description: disaster?.title || "Donation",
      order_id: order.id,
      handler: function (response) {
        alert("Payment Successful 🎉");
        console.log(response);
      },
      prefill: {
        name: name,
        email: email,
      },
      theme: {
        color: "#16a34a",
      },
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  return (
    <section
      className="py-5"
      style={{
        background: "linear-gradient(180deg, #f7fafc, #eef2f7)",
      }}
    >
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-md-6 col-lg-5">
            <div className="p-4 shadow-lg bg-white rounded-4">
              <div className="text-center mb-4">
                <h4 className="fw-bold">Complete Your Donation</h4>
                <p className="text-muted small">
                  Supporting: <strong>{disaster?.title}</strong>
                </p>
              </div>

              <form onSubmit={handlePayment}>
                <div className="form-floating mb-3">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                  <label>Full Name</label>
                </div>

                <div className="form-floating mb-3">
                  <input
                    type="email"
                    className="form-control"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                  <label>Email</label>
                </div>

                <div className="form-floating mb-4">
                  <input
                    type="number"
                    className="form-control"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    required
                  />
                  <label>Donation Amount (₹)</label>
                </div>

                <button
                  type="submit"
                  className="btn w-100 py-2 rounded-pill fw-semibold"
                  style={{
                    background: "linear-gradient(135deg, #22c55e, #16a34a)",
                    color: "#fff",
                  }}
                >
                  Proceed to Secure Payment
                </button>
              </form>

              <p className="text-center text-muted small mt-3">
                🔒 Secure payments powered by Razorpay
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DonationForm;
