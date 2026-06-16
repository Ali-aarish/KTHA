// Auth controller — Demo (no real password checks, returns a fake token)

let users = [
  { id: 1, name: "Demo Customer", phone: "+966500000000", role: "customer" },
];

// POST /api/auth/login
exports.login = (req, res) => {
  const { phone } = req.body;
  const user = users.find((u) => u.phone === phone) || users[0];
  // Demo token only — NOT secure, just for testing the flow
  res.json({ token: "demo-token-123", user });
};

// POST /api/auth/register
exports.register = (req, res) => {
  const { name, phone, role } = req.body;
  const newUser = { id: users.length + 1, name, phone, role: role || "customer" };
  users.push(newUser);
  res.status(201).json({ token: "demo-token-123", user: newUser });
};
