const express = require("express");
const CommenRoutes = require("./Commen/Index");
const ClientRoutes = require("./Client/Index");
const TrainerRoutes = require("./Trainer/Index");

const router = express.Router();

router.use("/common", CommenRoutes);
router.use("/client", ClientRoutes);
router.use("/trainer", TrainerRoutes);

module.exports = router;
