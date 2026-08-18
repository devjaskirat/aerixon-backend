const express = require("express");
const router = express.Router();
const { retryEmergency } = require("../controllers/retry.controller");

router.post("/:emergencyId", retryEmergency);

module.exports = router;
