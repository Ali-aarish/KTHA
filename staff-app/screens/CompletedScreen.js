// CompletedScreen — Demo
// Lists orders that have been handed off to customers.

import React, { useEffect, useState } from "react";
import { getOrders } from "../services/apiClient";
import OrderCard from "../components/OrderCard";

export default function CompletedScreen() {
  const [orders, setOrders] = useState([]);

  // GET /orders → keep only handed_off
  useEffect(() => {
    getOrders().then(setOrders);
  }, []);

  return (
    <div>
      <h2>Completed</h2>
      {orders
        .filter((o) => o.status === "handed_off")
        .map((o) => (
          <OrderCard key={o.id} order={o} />
        ))}
    </div>
  );
}
