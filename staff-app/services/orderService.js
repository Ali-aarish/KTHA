// Order service — Demo
const BASE_URL = "http://localhost:5000/api";

// Advance an order's status → PATCH /orders/:id/status {status} → order
// status flow: placed → preparing → ready → handed_off
export async function updateStatus(id, status) {
  const res = await fetch(`${BASE_URL}/orders/${id}/status`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status }),
  });
  return res.json();
}
