// Store service — Demo
const BASE_URL = "http://localhost:5000/api";

// Add a store → POST /stores {name,city,spots} → store
export async function addStore({ name, city, spots }) {
  const res = await fetch(`${BASE_URL}/stores`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, city, spots }),
  });
  return res.json();
}

// Add a menu item → POST /menu {name,price,category} → item
export async function addMenuItem({ name, price, category }) {
  const res = await fetch(`${BASE_URL}/menu`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, price, category }),
  });
  return res.json();
}
