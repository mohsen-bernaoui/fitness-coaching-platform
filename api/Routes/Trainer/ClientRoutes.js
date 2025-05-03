const express = require("express");
const ClientController = require("../../Controllers/Trainer/ClientController");

const router = express.Router();

// Client Management Routes
router.get("/clients", ClientController.getClients);
router.get("/clients/:clientId", ClientController.getClientDetails);
router.post("/clients", ClientController.addClient);
router.delete("/clients/:clientId", ClientController.removeClient);
router.get("/unassigned", ClientController.getClientsWithoutTrainer);
router.post("/assign", ClientController.assignClientsToTrainer);
module.exports = router;
