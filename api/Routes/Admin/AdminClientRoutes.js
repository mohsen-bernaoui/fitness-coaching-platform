const express = require("express");
const router = express.Router();
const AdminClientController = require("../../Controllers/Admin/AdminClientController");

router.get("/", AdminClientController.getAllClients);
router.get("/:clientId", AdminClientController.getClientById);
router.put("/:clientId", AdminClientController.updateClient);
router.post("/:clientId/:trainerId", AdminClientController.assignTrainer);
router.put("/:clientId", AdminClientController.unassignTrainer);
module.exports = router;
