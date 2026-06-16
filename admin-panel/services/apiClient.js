// API client — Demo
// Reads orders, stores, and the menu from the KTHA backend.

const BASE_URL = "http://localhost:5000/api";

// List all orders → [ {id,storeId,items,total,paymentType,status,arrived,car} ]
export async function getOrders() {
  const res = await fetch(`${BASE_URL}/orders`);
  return res.json();
}

// List all stores → [ {id,name,city,spots} ]
export async function getStores() {
  const res = await fetch(`${BASE_URL}/stores`);
  return res.json();
}

// List all menu items → [ {id,name,price,category} ]
export async function getMenu() {
  const res = await fetch(`${BASE_URL}/menu`);
  return res.json();
}
