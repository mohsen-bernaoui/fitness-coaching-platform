const express = require("express");
const router = express.Router();
const AdminUserController = require("../../Controllers/Admin/AdminUserController");

router.get("/users", AdminUserController.getAllUsers);
router.get("/users/:id", AdminUserController.getUserById);
router.put("/users/:id", AdminUserController.updateUser);
router.delete("/users/:id", AdminUserController.deleteUser);

module.exports = router;
