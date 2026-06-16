// Helpers — Demo
// Small reusable helper functions.

// Add up the total price of a list of items
function calcTotal(items = []) {
  return items.reduce((sum, item) => sum + (item.price || 0), 0);
}

// Rough estimate of how long an order takes to prepare (demo logic)
function prepMinutes(items = []) {
  return 3 + items.length * 2;
}

module.exports = { calcTotal, prepMinutes };
