// Store routes — Demo
const express = require("express");
const router = express.Router();
const storeController = require("../controllers/storeController");

// GET  /api/stores     → list stores
// POST /api/stores     → add a store
router.get("/", storeController.getStores);
router.post("/", storeController.addStore);

module.exports = router;
