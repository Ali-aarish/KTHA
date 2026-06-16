// MenuScreen — Demo
// Loads the menu (GET /menu) and lets the customer add items to the cart.

import React, { useEffect, useState } from "react";
import { getMenu } from "../services/apiClient";
import MenuItem from "../components/MenuItem";
import Button from "../components/Button";

export default function MenuScreen({ cart, onAdd, onNext }) {
  const [menu, setMenu] = useState([]);

  // GET /menu → [ {id,name,price,category} ]
  useEffect(() => {
    getMenu().then(setMenu);
  }, []);

  return (
    <div>
      <h2>Menu</h2>
      {menu.map((item) => (
        <MenuItem key={item.id} item={item} onAdd={onAdd} />
      ))}
      <Button label={`View Cart (${cart.length})`} onPress={onNext} disabled={cart.length === 0} />
    </div>
  );
}
