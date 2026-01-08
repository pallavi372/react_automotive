import React from "react";
import { Booking } from "../../App";
import "./dashboard.css";

interface Props {
  bookings: Booking[];
}

const BookedServicesPage: React.FC<Props> = ({ bookings }) => {
  return (
    <div className="dashboard-page-content">
      <h2>Booked Services</h2>

      {bookings.length === 0 ? (
        <p>No bookings yet.</p>
      ) : (
        <table className="dashboard-table">
          <thead>
            <tr>
              <th>Customer Name</th>
              <th>Car Model</th>
              <th>Date</th>
              <th>Service</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((b, index) => (
              <tr key={index}>
                <td>{b.customerName}</td>
                <td>{b.carModel}</td>
                <td>{b.date}</td>
                <td>{b.service}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default BookedServicesPage;
