// IncomingOrdersScreen — Demo
// Loads orders (GET /orders) and advances placed → preparing → ready.

import React, { useEffect, useState } from "react";
import { getOrders } from "../services/apiClient";
import { updateStatus } from "../services/orderService";
import OrderCard from "../components/OrderCard";

// What the next status is for a given current status
const next = { placed: "preparing", preparing: "ready" };

export default function IncomingOrdersScreen() {
  const [orders, setOrders] = useState([]);

  // GET /orders on load
  const load = () => getOrders().then(setOrders);
  useEffect(() => {
    load();
  }, []);

  // PATCH /orders/:id/status to the next step, then reload
  const advance = async (order) => {
    await updateStatus(order.id, next[order.status]);
    load();
  };

  return (
    <div>
      <h2>Incoming Orders</h2>
      {orders
        .filter((o) => next[o.status])
        .map((o) => (
          <OrderCard
            key={o.id}
            order={o}
            actionLabel={`Mark ${next[o.status]}`}
            onAction={advance}
          />
        ))}
    </div>
  );
}
