// CheckoutScreen — Demo
// Pick a payment type and place the order (POST /orders, status "placed").

import React, { useState } from "react";
import { placeOrder } from "../services/orderService";
import Button from "../components/Button";

// Demo store the order is picked up from
const storeId = 1;

export default function CheckoutScreen({ cart, total, onPlaced }) {
  const [paymentType, setPaymentType] = useState("card");

  // POST /orders → order with status "placed"
  const place = async () => {
    const items = cart.map((i) => i.name);
    const order = await placeOrder({ items, total, storeId, paymentType });
    onPlaced(order);
  };

  return (
    <div>
      <h2>Checkout</h2>
      <p>Total: {total} SAR</p>
      <Button label="Pay by Card" onPress={() => setPaymentType("card")} />
      <Button label="Pay by Wallet" onPress={() => setPaymentType("wallet")} />
      <p>Paying with: {paymentType}</p>
      <Button label="Place Order" onPress={place} />
    </div>
  );
}
