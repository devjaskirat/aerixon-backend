const express = require("express");
const router = express.Router();

const { getMetrics } = require("../controllers/metrics.controller");
const { authenticate, authorize } = require("../middlewares/auth.middleware");

// 🔐 Ops visibility → ADMIN only
router.get(
  "/",
  authenticate,
  authorize("ADMIN"),
  getMetrics
);

module.exports = router;
