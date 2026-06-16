// OrderCard — Demo
// One order with its items, total (SAR), status, and an action button.

import React from "react";
import CarBadge from "./CarBadge";
import Button from "./Button";

export default function OrderCard({ order, actionLabel, onAction }) {
  return (
    <div style={{ border: "1px solid #ccc", padding: 8, borderRadius: 6 }}>
      <p>Order #{order.id} — {order.total} SAR</p>
      <p>Items: {order.items.join(", ")}</p>
      <p>Status: {order.status}</p>
      {order.arrived && <CarBadge car={order.car} />}
      {actionLabel && <Button label={actionLabel} onPress={() => onAction(order)} />}
    </div>
  );
}
