import React, { useState } from "react";
import "./consultation.css";

function ConsultationPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    country: "",
    time: "",
    message: "",
  });

  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSuccess(true);
  };

  return (
    <section className="consult-page">

      <div className="consult-card page">

        <h2>Book Free Consultation</h2>
        <p className="sub">
          Get expert guidance tailored to your study abroad goals
        </p>

        <form onSubmit={handleSubmit}>

          <input placeholder="Full Name" />
          <input placeholder="Email Address" />
          <input placeholder="Mobile Number" />

          <select>
            <option>Select Country</option>
            <option>USA</option>
            <option>UK</option>
            <option>Canada</option>
          </select>

          <select>
            <option>Select Time Slot</option>
            <option>Morning</option>
            <option>Afternoon</option>
            <option>Evening</option>
          </select>

          <textarea
            rows="4"
            placeholder="Briefly describe your goals (100 words max)"
          ></textarea>

          <button className="primary-btn">
            Book Consultation
          </button>

          {success && <div className="success">✅ Request Sent</div>}

        </form>

      </div>

    </section>
  );
}

export default ConsultationPage;