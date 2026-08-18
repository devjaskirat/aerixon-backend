const express = require("express");
const router = express.Router();

const { allocateEmergency } = require("../controllers/allocation.controller");
const { authenticate, authorize } = require("../middlewares/auth.middleware");

// FINAL ROUTE:
// POST /allocate/:emergencyId
router.post(
  "/:emergencyId",
  (req, res, next) => {
    console.log("🔥 Allocation route HIT");
    next();
  },
  authenticate,
  authorize("ADMIN", "DISPATCHER"),
  allocateEmergency
);

module.exports = router;
