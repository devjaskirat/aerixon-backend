const express = require("express");
const router = express.Router();

const { getNextEmergency } = require("../controllers/priority.controller");

router.get("/next", getNextEmergency);

module.exports = router;
