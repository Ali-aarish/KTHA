// Dashboard page — Demo
// High-level stats: total orders, total stores, and a count per status.

import React, { useEffect, useState } from "react";
import { getOrders, getStores } from "../services/apiClient";

export default function Dashboard() {
  const [orders, setOrders] = useState([]);
  const [stores, setStores] = useState([]);

  useEffect(() => {
    getOrders().then(setOrders);
    getStores().then(setStores);
  }, []);

  // Count how many orders are currently "ready" for handoff
  const ready = orders.filter((o) => o.status === "ready").length;

  return (
    <div>
      <h1>Dashboard 📊</h1>
      <div className="stats">
        <div className="stat-card">
          <h3>Total Orders</h3>
          <p>{orders.length}</p>
        </div>
        <div className="stat-card">
          <h3>Stores</h3>
          <p>{stores.length}</p>
        </div>
        <div className="stat-card">
          <h3>Ready for Handoff</h3>
          <p>{ready}</p>
        </div>
      </div>
    </div>
  );
}
