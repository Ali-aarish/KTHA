// MenuItem — Demo
// One menu item (name, category, SAR price) with an Add button.

import React from "react";
import Button from "./Button";

export default function MenuItem({ item, onAdd }) {
  return (
    <div style={{ border: "1px solid #ccc", padding: 8, borderRadius: 6 }}>
      <h4>{item.name}</h4>
      <p>
        {item.category} — {item.price} SAR
      </p>
      <Button label="Add" onPress={() => onAdd(item)} />
    </div>
  );
}
