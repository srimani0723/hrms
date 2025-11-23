const express = require("express");
const router = express();

const {
  assignEmployeesToTeam,
  unAssignEmployeesToTeam,
} = require("../controllers/employeeTeamsController");
const authMiddleware = require("../middlewares/authMiddleware");

router.post("/:teamId/assign", authMiddleware, assignEmployeesToTeam);
router.delete("/:teamId/unassign", authMiddleware, unAssignEmployeesToTeam);

module.exports = router;
