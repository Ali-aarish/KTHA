// CarBadge — Demo
// Shows the customer's car so staff can spot it: color + plate + spot.

import React from "react";

export default function CarBadge({ car }) {
  if (!car) return null;
  return (
    <span style={{ border: "1px solid #1aa053", padding: 4, borderRadius: 4 }}>
      🚗 {car.color} · {car.plate} · Spot {car.spot}
    </span>
  );
}
