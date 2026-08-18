const express = require("express");
const router = express.Router();

const { createEmergency } = require("../controllers/emergency.controller");

router.post("/", createEmergency);

module.exports = router;
