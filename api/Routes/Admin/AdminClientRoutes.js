const express = require("express");
const router = express.Router();
const AdminClientController = require("../../Controllers/Admin/AdminClientController");

router.get("/clients", AdminClientController.getAllClients);
router.get("/clients/:clientId", AdminClientController.getClientById);
router.put("/clients/:clientId", AdminClientController.updateClient);
router.post("/clients/:clientId/:trainerId", AdminClientController.assignTrainer);
router.put("/clients/:clientId", AdminClientController.unassignTrainer);
module.exports = router;
