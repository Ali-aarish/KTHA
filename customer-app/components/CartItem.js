// CartItem — Demo
// One line in the cart: item name + price in SAR.

import React from "react";

export default function CartItem({ item }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between" }}>
      <span>{item.name}</span>
      <span>{item.price} SAR</span>
    </div>
  );
}
