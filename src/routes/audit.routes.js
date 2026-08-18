const express = require("express");
const router = express.Router();
const { getAuditLogs } = require("../controllers/audit.controller");
const { authenticate, authorize } = require("../middlewares/auth.middleware");

router.get(
  "/",
  authenticate,
  authorize("ADMIN"),
  getAuditLogs
);

module.exports = router;
