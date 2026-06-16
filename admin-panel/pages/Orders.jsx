// Orders page — Demo
// Lists all orders (GET /orders) with status and the arrived flag.

import React, { useEffect, useState } from "react";
import { getOrders } from "../services/apiClient";
import DataTable from "../components/DataTable";

const columns = [
  { key: "id", label: "Order #" },
  { key: "total", label: "Total (SAR)" },
  { key: "status", label: "Status" },
  { key: "arrived", label: "Arrived" },
];

export default function Orders() {
  const [orders, setOrders] = useState([]);

  // GET /orders on load
  useEffect(() => {
    getOrders().then(setOrders);
  }, []);

  return (
    <div>
      <h1>Orders 📦</h1>
      <DataTable columns={columns} rows={orders} />
    </div>
  );
}
