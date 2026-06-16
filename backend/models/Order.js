// Order model — Demo
// Example shape of an order, including curbside arrival info.

const OrderSchema = {
  id: "Number — unique id",
  storeId: "Number — which store to pick up from",
  items: "Array — items with quantity",
  total: "Number — total price",
  paymentType: "String — card / wallet",
  status: "String — placed / preparing / ready / handed_off",
  arrived: "Boolean — has the customer arrived?",
  car: "Object — { color, plate, spot } when they check in",
};

module.exports = OrderSchema;
