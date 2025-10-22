import { useState } from "react";
import { supabase } from "../lib/supabaseClient";
import "../App.css";

export default function Reservation() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    date: "",
    time: "",
    message: "",
  });
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("Submitting...");

    const { error } = await supabase.from("reservations").insert([
      {
        customer_name: form.name,
        email: form.email,
        date: form.date,
        time: form.time,
        message: form.message,
      },
    ]);

    if (error) {
      console.error(error);
      setStatus("❌ Failed to save. Try again.");
    } else {
      setStatus("✅ Reservation submitted successfully!");
      setForm({ name: "", email: "", date: "", time: "", message: "" });
    }
  };

  return (
    <section className="form-section">
      <h2>Reserve a Table</h2>
      <p>We’d love to welcome you. Fill in your details below.</p>

      <form onSubmit={handleSubmit} className="reservation-form">
        <div className="form-group">
          <label>Name</label>
          <input
            type="text"
            name="name"
            required
            value={form.name}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Email</label>
          <input
            type="email"
            name="email"
            required
            value={form.email}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Date</label>
          <input
            type="date"
            name="date"
            required
            value={form.date}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Time</label>
          <input
            type="time"
            name="time"
            required
            value={form.time}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Message</label>
          <textarea
            name="message"
            rows="3"
            value={form.message}
            onChange={handleChange}
          ></textarea>
        </div>

        <button type="submit" className="btn">Submit Reservation</button>
      </form>

      {status && <p className="status-msg">{status}</p>}
    </section>
  );
}
