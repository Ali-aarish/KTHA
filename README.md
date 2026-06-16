# KTHA 🚗🛍️

**A Smart Vehicle-Based Pickup and Ordering Platform.**

📍 Country: Saudi Arabia

---

## What is KTHA?

KTHA lets customers order ahead from their phone and pick it up **from their car**
— curbside. The customer places an order, drives to the store, taps **"I've
arrived"** with their car details, and a staff member brings the order out to the
car. No parking, no queues. An operations team manages stores, orders, and
efficiency.

## The Apps

| App | Who uses it | What they do |
|-----|-------------|--------------|
| **Customer App** | Customers | Order ahead, pay, check in on arrival, get the order at their car |
| **Staff App** | Store staff | See orders, prepare them, hand off to the right car |
| **Admin Panel** | Operations team | Manage stores, menus, orders, and performance |

All connect to a single **Backend** that stores the data and runs the logic.

## Main Features

- 🛒 **Order Ahead** — Order from the app before arriving
- 🚗 **Curbside Pickup** — Get your order brought to your car
- 📍 **Arrival Check-In** — Tap "I'm here" with your car color & plate
- 🧾 **Order Management** — Staff track and prepare orders
- ⏱️ **Operational Efficiency** — Faster handoffs, less waiting
- 💳 **Payments** — Pay in the app (card, wallet)

## Project Structure

```
KTHA/
├── customer-app/    → App for customers
├── staff-app/       → App for store staff
├── admin-panel/     → Dashboard for the operations team
├── backend/         → Server, database, and business logic
└── docs/            → Project documentation
```

## Tech (Suggested)

- **Customer / Staff Apps**: React Native / Flutter (mobile)
- **Admin Panel**: React (web dashboard)
- **Backend**: Node.js + Express
- **Database**: MongoDB / PostgreSQL
- **Live Updates**: Real-time order status (WebSocket/Socket.IO)
- **Payments**: Payment gateway (card, wallet)

## Demo Code

This project ships with **lightweight demo code** to show how the pieces
connect. It uses **in-memory sample data** (no real database), is heavily
commented, and is for learning — not production.

- Backend serves a sample menu and accepts orders at `http://localhost:5000/api`
- Each app fetches from that backend and shows a simple working screen

> To run it for real, each part still needs its own `package.json` + dependencies.
