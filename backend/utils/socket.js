// Socket util — Demo
// Placeholder for real-time order updates (e.g. Socket.IO).
// In the demo it just logs events instead of pushing live updates.

function emitOrderUpdate(orderId, status) {
  console.log(`🔔 (demo) Order ${orderId} is now: ${status}`);
  // Real app: io.to(storeId).emit("orderUpdate", { orderId, status });
}

module.exports = { emitOrderUpdate };
