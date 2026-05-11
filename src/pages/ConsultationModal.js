import React, { useState, useEffect } from "react";
import "./Consultation.css";

function ConsultationModal({ open, onClose }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    location: "",
    country: "",
    message: "",
  });

  const [success, setSuccess] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "auto";
  }, [open]);

  if (!open) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setSuccess(true);

    setTimeout(() => {
      setSuccess(false);
      onClose();
    }, 2000);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="consult-card " onClick={(e) => e.stopPropagation()}>
        <div className="modal-title">
          <button className="close-btn" onClick={onClose}>✕</button>

          <h4>Book Consultation</h4>
        </div>
        <form onSubmit={handleSubmit}>

          <input placeholder="Name" onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <input placeholder="Email" />
          <input placeholder="Phone Number" />

          <input placeholder="Current Location" />

          <select>
            <option>Country</option>
            <option>USA</option>
            <option>UK</option>
            <option>Canada</option>
          </select>


          <textarea placeholder="Tell us about your goals (optional)" rows="3"></textarea>

          <button className="primary-btn">Book Now</button>

          {success && <div className="success">Submitted</div>}

        </form>

      </div>
    </div>
  );
}

export default ConsultationModal;