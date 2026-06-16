// API client — Demo
// Reads the menu and stores from the KTHA backend.

const BASE_URL = "http://localhost:5000/api";

// List menu items → [ {id,name,price,category} ]
export async function getMenu() {
  const res = await fetch(`${BASE_URL}/menu`);
  return res.json();
}

// List stores → [ {id,name,city,spots} ]
export async function getStores() {
  const res = await fetch(`${BASE_URL}/stores`);
  return res.json();
}
