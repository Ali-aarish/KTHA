// Admin Panel — Demo entry point
// Simple sidebar layout that swaps the active page.

import React, { useState } from "react";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import Stores from "./pages/Stores";
import Menu from "./pages/Menu";
import Orders from "./pages/Orders";

// Map page name → component
const pages = {
  Dashboard,
  Stores,
  Menu,
  Orders,
};

export default function App() {
  const [page, setPage] = useState("Dashboard");
  const Page = pages[page];

  return (
    <div style={{ display: "flex" }}>
      <Sidebar onNavigate={setPage} />
      <main style={{ flex: 1, padding: 16 }}>
        <h1>KTHA Admin 🚙</h1>
        <Page />
      </main>
    </div>
  );
}
