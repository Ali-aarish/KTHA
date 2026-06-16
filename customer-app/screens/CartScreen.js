// CartScreen — Demo
// Shows the items in the cart and the running total (SAR).

import React from "react";
import CartItem from "../components/CartItem";
import Button from "../components/Button";

export default function CartScreen({ cart, onBack, onNext }) {
  // Sum item prices for the SAR total
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div>
      <h2>Your Cart</h2>
      {cart.map((item, i) => (
        <CartItem key={i} item={item} />
      ))}
      <h3>Total: {total} SAR</h3>
      <Button label="Back" onPress={onBack} />
      <Button label="Checkout" onPress={() => onNext(total)} />
    </div>
  );
}
