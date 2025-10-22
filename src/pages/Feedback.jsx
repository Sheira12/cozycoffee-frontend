import { useState } from "react";
import { supabase } from "../lib/supabaseClient";
import "../App.css";

export default function Feedback() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("Submitting...");

    const { error } = await supabase.from("feedback").insert([
      {
        name: form.name,
        email: form.email,
        message: form.message,
      },
    ]);

    if (error) {
      console.error(error);
      setStatus("❌ Failed to send feedback. Please try again.");
    } else {
      setStatus("✅ Thank you! Your feedback has been sent.");
      setForm({ name: "", email: "", message: "" });
    }
  };

  return (
    <section className="form-section">
      <h2>We’d Love Your Feedback</h2>
      <p>Share your thoughts and help us brew better experiences ☕</p>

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
          <label>Message</label>
          <textarea
            name="message"
            rows="4"
            required
            value={form.message}
            onChange={handleChange}
          ></textarea>
        </div>

        <button type="submit" className="btn">Send Feedback</button>
      </form>

      {status && <p className="status-msg">{status}</p>}
    </section>
  );
}
