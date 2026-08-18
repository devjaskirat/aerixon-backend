const express = require("express");
const router = express.Router();

const { autoAllocate } = require("../controllers/autoAllocation.controller");

router.post("/run", autoAllocate);

module.exports = router;
