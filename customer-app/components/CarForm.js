// CarForm — Demo
// Inputs for the customer's car so staff can find them at the curb.

import React from "react";

export default function CarForm({ car, onChange }) {
  // Helper: update one field of the car object
  const set = (field) => (e) => onChange({ ...car, [field]: e.target.value });

  return (
    <div>
      <input value={car.color} onChange={set("color")} placeholder="Car color" />
      <input value={car.plate} onChange={set("plate")} placeholder="Plate number" />
      <input value={car.spot} onChange={set("spot")} placeholder="Parking spot" />
    </div>
  );
}
