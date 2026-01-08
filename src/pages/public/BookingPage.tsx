import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Booking } from "../../App";
import "./Booking.css";

interface Props {
  bookings: Booking[];
  setBookings: React.Dispatch<React.SetStateAction<Booking[]>>;
}

const BookingPage: React.FC<Props> = ({ bookings, setBookings }) => {
  const [formData, setFormData] = useState<Booking>({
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

    const updatedBookings = [...bookings, formData];

    setBookings(updatedBookings); // update state
    localStorage.setItem("bookings", JSON.stringify(updatedBookings)); // persist in localStorage

    setFormData({ customerName: "", carModel: "", date: "", service: "" }); // clear form
    navigate("/dashboard/booked-services"); // redirect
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
          <option>AC Service</option>
          <option>Clutch & Suspension Service</option>
          <option>Wheel Service</option>
        </select>

        <button type="submit">Book Now</button>
      </form>
    </div>
  );
};

export default BookingPage;


  