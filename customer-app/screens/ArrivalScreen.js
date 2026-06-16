// ArrivalScreen — Demo
// Customer drives up, enters car details, and taps "I've arrived"
// (PATCH /orders/:id/arrive → sets arrived=true, car={color,plate,spot}).

import React, { useState } from "react";
import { arrive } from "../services/orderService";
import CarForm from "../components/CarForm";
import Button from "../components/Button";

export default function ArrivalScreen({ order, onArrived }) {
  const [car, setCar] = useState({ color: "White", plate: "RUH 1234", spot: "A3" });

  // PATCH /orders/:id/arrive → order with arrived=true
  const tapArrived = async () => {
    const updated = await arrive(order.id, car);
    onArrived(updated);
  };

  return (
    <div>
      <h2>Almost there!</h2>
      <CarForm car={car} onChange={setCar} />
      <Button label="I've arrived" onPress={tapArrived} />
    </div>
  );
}
