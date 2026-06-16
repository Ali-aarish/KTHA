// StatusScreen — Demo
// Polls order status (placed → preparing → ready → handed_off) via GET /orders.

import React, { useEffect, useState } from "react";
import { getOrders } from "../services/orderService";

export default function StatusScreen({ order }) {
  const [status, setStatus] = useState(order.status);

  // Poll every 3s and find this order's latest status
  useEffect(() => {
    const timer = setInterval(async () => {
      const orders = await getOrders();
      const mine = orders.find((o) => o.id === order.id);
      if (mine) setStatus(mine.status);
    }, 3000);
    return () => clearInterval(timer);
  }, [order.id]);

  return (
    <div>
      <h2>Order Status</h2>
      <p>Your order is: {status}</p>
      {status === "handed_off" && <p>Enjoy your meal! 🚗</p>}
    </div>
  );
}
