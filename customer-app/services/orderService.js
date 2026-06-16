// Order service — Demo
const BASE_URL = "http://localhost:5000/api";

// Place a curbside order → POST /orders → order (status "placed")
export async function placeOrder({ items, total, storeId, paymentType }) {
  const res = await fetch(`${BASE_URL}/orders`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ items, total, storeId, paymentType }),
  });
  return res.json();
}

// Tap "I've arrived" → PATCH /orders/:id/arrive {color,plate,spot} → order
export async function arrive(id, { color, plate, spot }) {
  const res = await fetch(`${BASE_URL}/orders/${id}/arrive`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ color, plate, spot }),
  });
  return res.json();
}

// List orders (used to poll status) → [orders]
export async function getOrders() {
  const res = await fetch(`${BASE_URL}/orders`);
  return res.json();
}
