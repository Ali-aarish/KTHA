// Store controller — Demo (in-memory sample data)

let stores = [
  { id: 1, name: "KTHA Café — Riyadh", city: "Riyadh", spots: 6 },
  { id: 2, name: "KTHA Café — Jeddah", city: "Jeddah", spots: 4 },
];

// GET /api/stores
exports.getStores = (req, res) => {
  res.json(stores);
};

// POST /api/stores
exports.addStore = (req, res) => {
  const { name, city, spots } = req.body;
  const newStore = { id: stores.length + 1, name, city, spots: spots || 4 };
  stores.push(newStore);
  res.status(201).json(newStore);
};
