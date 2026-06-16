// MenuItem model — Demo
// Example shape of a menu item.

const MenuItemSchema = {
  id: "Number — unique id",
  name: "String — item name",
  price: "Number — price in SAR",
  category: "String — e.g. Drinks, Food, Bakery",
  available: "Boolean — in stock or not",
};

module.exports = MenuItemSchema;
