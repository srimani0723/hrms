const express = require("express");
const {
  getAllEmployees,
  getEmployee,
  createEmployee,
  editEmployee,
  deleteEmployee,
} = require("../controllers/employeeController");
const authMiddleware = require("../middlewares/authMiddleware");

const router = express();

router.get("/", authMiddleware, getAllEmployees);
router.get("/:id", authMiddleware, getEmployee);
router.post("/", authMiddleware, createEmployee);
router.put("/:id", authMiddleware, editEmployee);
router.delete("/:id", authMiddleware, deleteEmployee);

module.exports = router;
