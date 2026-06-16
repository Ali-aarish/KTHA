// Customer App — Demo entry point
// State-based screen switch: Menu → Cart → Checkout → Arrival → Status.

import React, { useState } from "react";
import MenuScreen from "./screens/MenuScreen";
import CartScreen from "./screens/CartScreen";
import CheckoutScreen from "./screens/CheckoutScreen";
import ArrivalScreen from "./screens/ArrivalScreen";
import StatusScreen from "./screens/StatusScreen";

export default function App() {
  const [screen, setScreen] = useState("menu");
  const [cart, setCart] = useState([]);
  const [total, setTotal] = useState(0);
  const [order, setOrder] = useState(null);

  const addToCart = (item) => setCart([...cart, item]);

  return (
    <div>
      <header>
        <h1>KTHA 🚙</h1>
      </header>
      {screen === "menu" && (
        <MenuScreen cart={cart} onAdd={addToCart} onNext={() => setScreen("cart")} />
      )}
      {screen === "cart" && (
        <CartScreen
          cart={cart}
          onBack={() => setScreen("menu")}
          onNext={(t) => {
            setTotal(t);
            setScreen("checkout");
          }}
        />
      )}
      {screen === "checkout" && (
        <CheckoutScreen
          cart={cart}
          total={total}
          onPlaced={(o) => {
            setOrder(o);
            setScreen("arrival");
          }}
        />
      )}
      {screen === "arrival" && (
        <ArrivalScreen
          order={order}
          onArrived={(o) => {
            setOrder(o);
            setScreen("status");
          }}
        />
      )}
      {screen === "status" && <StatusScreen order={order} />}
    </div>
  );
}
