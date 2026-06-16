// API client — Demo
// Reads orders from the KTHA backend.

const BASE_URL = "http://localhost:5000/api";

// List all orders → [ {id,storeId,items,total,paymentType,status,arrived,car} ]
export async function getOrders() {
  const res = await fetch(`${BASE_URL}/orders`);
  return res.json();
}
