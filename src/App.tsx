import React, { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Public Navbar
import Navbar from "./components/Navbar";

// Public pages
import HomePage from "./pages/public/HomePage";
import AboutPage from "./pages/public/AboutPage";
import ContactPage from "./pages/public/ContactPage";
import ReviewsPage from "./pages/public/ReviewsPage";
import ServicesPage from "./pages/public/ServicesPage";
import BookingPage from "./pages/public/BookingPage";
import PriceListPage from "./pages/public/PriceListPage";

// Auth
import LoginPage from "./pages/auth/LoginPage";

// Dashboard pages
import DashboardPage from "./pages/dashboard/DashboardPage";
import BillingPage from "./pages/dashboard/BillingPage";
import CarsPage from "./pages/dashboard/CarsPage";
import BookedServicesPage from "./pages/dashboard/BookedServicesPage";

// Booking interface
export interface Booking {
  customerName: string;
  carModel: string;
  date: string;
  service: string;
}

function App() {
  // Load bookings from localStorage
  const [bookings, setBookings] = useState<Booking[]>(() => {
    const saved = localStorage.getItem("bookings");
    return saved ? JSON.parse(saved) : [];
  });

  return (
    <BrowserRouter>
      <Routes>
        {/* PUBLIC WEBSITE */}
        <Route path="/" element={<><Navbar /><HomePage /></>} />
        <Route path="/about" element={<><Navbar /><AboutPage /></>} />
        <Route path="/contact" element={<><Navbar /><ContactPage /></>} />
        <Route path="/reviews" element={<><Navbar /><ReviewsPage /></>} />
        <Route path="/services" element={<><Navbar /><ServicesPage /></>} />
        <Route path="/pricelist" element={<><Navbar /><PriceListPage /></>} />

        <Route path="/booking" element={<BookingPage bookings={bookings} setBookings={setBookings} />} />

        {/* AUTH */}
        <Route path="/login" element={<LoginPage />} />

        {/* DASHBOARD */}
        <Route path="/dashboard" element={<DashboardPage />}>
          <Route path="billing" element={<BillingPage />} />
          <Route path="cars" element={<CarsPage />} />
          <Route path="booked-services" element={<BookedServicesPage bookings={bookings} />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;

