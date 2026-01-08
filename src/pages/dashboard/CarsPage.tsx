import React, { useEffect, useState } from "react";
import "./dashboard.css";

interface Car {
  carId: number;
  customerId: number;
  carNumber: string;
  model: string;
  brand: string;
  year: number;
}

const CarsPage: React.FC = () => {
  const [cars, setCars] = useState<Car[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editing, setEditing] = useState(false);

  const [formData, setFormData] = useState<Car>({
    carId: 0,
    customerId: 0,
    carNumber: "",
    model: "",
    brand: "",
    year: 2023,
  });

  // 🔹 Fetch all cars
  const fetchCars = async () => {
    try {
      const res = await fetch("http://localhost:5000/api/cars");
      const data = await res.json();
      setCars(data);
      setLoading(false);
    } catch {
      setError("Failed to load cars");
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCars();
  }, []);

  // 🔹 Handle input change
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // 🔹 Add / Update car
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      if (editing) {
        await fetch(`http://localhost:5000/api/cars/${formData.carId}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        });
      } else {
        await fetch("http://localhost:5000/api/cars", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        });
      }

      setFormData({
        carId: 0,
        customerId: 0,
        carNumber: "",
        model: "",
        brand: "",
        year: 2023,
      });

      setEditing(false);
      fetchCars();
    } catch {
      setError("Failed to save car");
    }
  };

  // 🔹 Edit car
  const handleEdit = (car: Car) => {
    setFormData(car);
    setEditing(true);
  };

  // 🔹 Delete car
  const handleDelete = async (id: number) => {
    if (!window.confirm("Delete this car?")) return;

    try {
      await fetch(`http://localhost:5000/api/cars/${id}`, {
        method: "DELETE",
      });
      fetchCars();
    } catch {
      setError("Failed to delete car");
    }
  };

  if (loading) return <p>Loading cars...</p>;

  return (
    <div className="dashboard-page-content">
      <h2>Cars Management</h2>

      {error && <p className="error">{error}</p>}

      {/* 🔹 Add / Edit Form */}
      <form className="car-form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="carNumber"
          placeholder="Car Number"
          value={formData.carNumber}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="model"
          placeholder="Model"
          value={formData.model}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          name="brand"
          placeholder="Brand"
          value={formData.brand}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          name="year"
          placeholder="Year"
          value={formData.year}
          onChange={handleChange}
          required
        />

        <button type="submit">
          {editing ? "Update Car" : "Add Car"}
        </button>
      </form>

      {/* 🔹 Cars Table */}
      <table className="dashboard-table">
        <thead>
          <tr>
            <th>Car Number</th>
            <th>Model</th>
            <th>Brand</th>
            <th>Year</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {cars.map((car) => (
            <tr key={car.carId}>
              <td>{car.carNumber}</td>
              <td>{car.model}</td>
              <td>{car.brand}</td>
              <td>{car.year}</td>
              <td>
                <button onClick={() => handleEdit(car)}>Edit</button>
                <button onClick={() => handleDelete(car.carId)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CarsPage;
