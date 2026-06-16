// Menu page — Demo
// Lists menu items (GET /menu) and adds a new one (POST /menu). Prices in SAR.

import React, { useEffect, useState } from "react";
import { getMenu } from "../services/apiClient";
import { addMenuItem } from "../services/storeService";
import DataTable from "../components/DataTable";

const columns = [
  { key: "name", label: "Item" },
  { key: "category", label: "Category" },
  { key: "price", label: "Price (SAR)" },
];

export default function Menu() {
  const [menu, setMenu] = useState([]);
  const [form, setForm] = useState({ name: "", category: "Mains", price: 0 });

  const load = () => getMenu().then(setMenu);
  useEffect(() => {
    load();
  }, []);

  // POST /menu then reload the list
  const submit = async () => {
    await addMenuItem(form);
    load();
  };

  return (
    <div>
      <h1>Menu 🍔</h1>
      <input
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
        placeholder="Item name"
      />
      <input
        value={form.category}
        onChange={(e) => setForm({ ...form, category: e.target.value })}
        placeholder="Category"
      />
      <input
        type="number"
        value={form.price}
        onChange={(e) => setForm({ ...form, price: Number(e.target.value) })}
        placeholder="Price (SAR)"
      />
      <button className="btn" onClick={submit}>
        Add Item
      </button>
      <DataTable columns={columns} rows={menu} />
    </div>
  );
}
