// Staff App — Demo entry point
// State-based switch between Incoming, Handoff, and Completed screens.

import React, { useState } from "react";
import IncomingOrdersScreen from "./screens/IncomingOrdersScreen";
import HandoffScreen from "./screens/HandoffScreen";
import CompletedScreen from "./screens/CompletedScreen";
import Button from "./components/Button";

export default function App() {
  const [tab, setTab] = useState("incoming");

  return (
    <div>
      <header>
        <h1>KTHA Staff 🧑‍🍳</h1>
        <Button label="Incoming" onPress={() => setTab("incoming")} />
        <Button label="Handoff" onPress={() => setTab("handoff")} />
        <Button label="Completed" onPress={() => setTab("completed")} />
      </header>
      {tab === "incoming" && <IncomingOrdersScreen />}
      {tab === "handoff" && <HandoffScreen />}
      {tab === "completed" && <CompletedScreen />}
    </div>
  );
}
