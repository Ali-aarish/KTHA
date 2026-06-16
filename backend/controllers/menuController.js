// Menu controller — Demo (in-memory sample data, no database)

let menu = [
  { id: 1, name: "Latte", price: 16, category: "Drinks" },
  { id: 2, name: "Cappuccino", price: 17, category: "Drinks" },
  { id: 3, name: "Cheese Croissant", price: 12, category: "Bakery" },
  { id: 4, name: "Club Sandwich", price: 28, category: "Food" },
];

// GET /api/menu
exports.getMenu = (req, res) => {
  res.json(menu);
};

// POST /api/menu
exports.addMenuItem = (req, res) => {
  const { name, price, category } = req.body;
  const newItem = { id: menu.length + 1, name, price, category };
  menu.push(newItem);
  res.status(201).json(newItem);
};
