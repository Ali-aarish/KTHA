// Stores page — Demo
// Lists stores (GET /stores) and adds a new one (POST /stores).

import React, { useEffect, useState } from "react";
import { getStores } from "../services/apiClient";
import { addStore } from "../services/storeService";
import DataTable from "../components/DataTable";

const columns = [
  { key: "name", label: "Store" },
  { key: "city", label: "City" },
  { key: "spots", label: "Curbside Spots" },
];

export default function Stores() {
  const [stores, setStores] = useState([]);
  const [form, setForm] = useState({ name: "", city: "Riyadh", spots: 4 });

  const load = () => getStores().then(setStores);
  useEffect(() => {
    load();
  }, []);

  // POST /stores then reload the list
  const submit = async () => {
    await addStore(form);
    load();
  };

  return (
    <div>
      <h1>Stores 🏬</h1>
      <input
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
        placeholder="Store name"
      />
      <input
        value={form.city}
        onChange={(e) => setForm({ ...form, city: e.target.value })}
        placeholder="City (Riyadh/Jeddah)"
      />
      <input
        type="number"
        value={form.spots}
        onChange={(e) => setForm({ ...form, spots: Number(e.target.value) })}
        placeholder="Spots"
      />
      <button className="btn" onClick={submit}>
        Add Store
      </button>
      <DataTable columns={columns} rows={stores} />
    </div>
  );
}
