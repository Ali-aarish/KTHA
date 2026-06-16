// Order controller — Demo (in-memory sample data)
// This is the heart of KTHA: ordering + curbside arrival + handoff.

let orders = [];

// GET /api/orders
exports.getOrders = (req, res) => {
  res.json(orders);
};

// POST /api/orders  → place an order (before arriving)
exports.createOrder = (req, res) => {
  const { items, total, storeId, paymentType } = req.body;
  const newOrder = {
    id: orders.length + 1,
    storeId: storeId || 1,
    items,
    total,
    paymentType, // "card" | "wallet"
    status: "placed", // placed → preparing → ready → handed_off
    arrived: false,    // becomes true when customer checks in
    car: null,         // car details when they arrive
  };
  orders.push(newOrder);
  res.status(201).json(newOrder);
};

// PATCH /api/orders/:id/status  → staff move the order along
exports.updateStatus = (req, res) => {
  const order = orders.find((o) => o.id === Number(req.params.id));
  if (!order) return res.status(404).json({ message: "Order not found" });
  order.status = req.body.status || order.status;
  res.json(order);
};

// PATCH /api/orders/:id/arrive  → customer taps "I've arrived"
exports.arrive = (req, res) => {
  const order = orders.find((o) => o.id === Number(req.params.id));
  if (!order) return res.status(404).json({ message: "Order not found" });
  const { color, plate, spot } = req.body; // car color, plate, parking spot
  order.arrived = true;
  order.car = { color, plate, spot };
  res.json(order);
};
