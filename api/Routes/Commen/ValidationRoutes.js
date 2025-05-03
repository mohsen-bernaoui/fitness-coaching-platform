const express = require("express");
const ValidationController = require("../../Controllers/Commen/ValidationController");

const router = express.Router();

router.post("/refreshAccess", ValidationController.refreshAccess);

module.exports = router;
