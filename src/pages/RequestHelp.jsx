import { useState } from "react";
import axios from "axios";

const RequestHelp = () => {

  const [form, setForm] = useState({
    name: "",
    email: "",
    category: "",
    description: "",
    location: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {

      await axios.post("http://localhost:1337/api/help-requests", {
        data: {
          name: form.name,
          email: form.email,
          category: form.category,
          description: form.description,
          location: form.location,
          statuss: "Active"
        }
      });

      alert("Help request submitted!");

      setForm({
        name: "",
        email: "",
        category: "",
        description: "",
        location: ""
      });

    } catch (error) {
      console.error(error);
      alert("Something went wrong");
    }
  };

  return (
    <div className="container py-5">

      <h2 className="text-center mb-4">Request Help</h2>

      <form onSubmit={handleSubmit}>

        <input
          className="form-control mb-3"
          name="name"
          placeholder="Your Name"
          value={form.name}
          onChange={handleChange}
        />

        <input
          className="form-control mb-3"
          name="email"
          placeholder="Email"
          onChange={handleChange}
        />

        <input
          className="form-control mb-3"
          name="category"
          placeholder="Category (Education / Medical)"
          onChange={handleChange}
        />

        <textarea
          className="form-control mb-3"
          name="description"
          placeholder="Describe your problem"
          onChange={handleChange}
        />

        <input
          className="form-control mb-3"
          name="location"
          placeholder="Location"
          onChange={handleChange}
        />

        <button className="btn btn-primary">
          Submit Request
        </button>

      </form>

    </div>
  );
};

export default RequestHelp;