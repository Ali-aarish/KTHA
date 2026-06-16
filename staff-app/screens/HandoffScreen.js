// HandoffScreen — Demo
// Shows ready orders where the customer has arrived (with car details),
// so staff can walk them out and mark handed_off.

import React, { useEffect, useState } from "react";
import { getOrders } from "../services/apiClient";
import { updateStatus } from "../services/orderService";
import OrderCard from "../components/OrderCard";

export default function HandoffScreen() {
  const [orders, setOrders] = useState([]);

  const load = () => getOrders().then(setOrders);
  useEffect(() => {
    load();
  }, []);

  // PATCH /orders/:id/status → handed_off
  const handOff = async (order) => {
    await updateStatus(order.id, "handed_off");
    load();
  };

  return (
    <div>
      <h2>Curbside Handoff</h2>
      {orders
        .filter((o) => o.arrived && o.status === "ready")
        .map((o) => (
          <OrderCard key={o.id} order={o} actionLabel="Hand off" onAction={handOff} />
        ))}
    </div>
  );
}
