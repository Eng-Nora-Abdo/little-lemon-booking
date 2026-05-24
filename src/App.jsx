import { useState } from "react";

export default function App() {
  const [form, setForm] = useState({
    name: "",
    date: "",
    time: "",
    guests: 1,
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    let newErrors = {};

    if (!form.name) newErrors.name = "Name is required";
    if (!form.date) newErrors.date = "Date is required";
    if (!form.time) newErrors.time = "Time is required";
    if (form.guests < 1) newErrors.guests = "At least 1 guest";

    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      setSubmitted(true);
    }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "50px auto", fontFamily: "Arial" }}>
      <h2>Little Lemon Booking</h2>

      {submitted ? (
        <h3 style={{ color: "green" }}>Booking Confirmed 🎉</h3>
      ) : (
        <form onSubmit={handleSubmit}>
          <div>
            <input
              name="name"
              placeholder="Your Name"
              value={form.name}
              onChange={handleChange}
            />
            <p style={{ color: "red" }}>{errors.name}</p>
          </div>

          <div>
            <input
              type="date"
              name="date"
              value={form.date}
              onChange={handleChange}
            />
            <p style={{ color: "red" }}>{errors.date}</p>
          </div>

          <div>
            <input
              type="time"
              name="time"
              value={form.time}
              onChange={handleChange}
            />
            <p style={{ color: "red" }}>{errors.time}</p>
          </div>

          <div>
            <input
              type="number"
              name="guests"
              value={form.guests}
              min="1"
              onChange={handleChange}
            />
            <p style={{ color: "red" }}>{errors.guests}</p>
          </div>

          <button type="submit">Book Table</button>
        </form>
      )}
    </div>
  );
}