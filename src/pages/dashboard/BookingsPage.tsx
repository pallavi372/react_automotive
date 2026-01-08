import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Booking.css";
import { Booking } from "../../App";

interface Props {
  bookings: Booking[];
  setBookings: React.Dispatch<React.SetStateAction<Booking[]>>;
}

const BookingPage: React.FC<Props> = ({ bookings, setBookings }) => {
  const [formData, setFormData] = useState({
    customerName: "",
    carModel: "",
    date: "",
    service: "",
  });

  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setBookings([...bookings, formData]); // Add booking
    setFormData({ customerName: "", carModel: "", date: "", service: "" });
    navigate("/dashboard/booked-services"); // Redirect to dashboard page
  };

  return (
    <div className="booking-container">
      <h1>Book a Service</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="customerName"
          placeholder="Customer Name"
          value={formData.customerName}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="carModel"
          placeholder="Car Model"
          value={formData.carModel}
          onChange={handleChange}
          required
        />
        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          required
        />
        <select
          name="service"
          value={formData.service}
          onChange={handleChange}
          required
        >
          <option value="">Select Service</option>
          <option>Oil Change</option>
          <option>Car Wash</option>
          <option>General Service</option>
        </select>
        <button type="submit">Book Now</button>
      </form>
    </div>
  );
};

export default BookingPage;
