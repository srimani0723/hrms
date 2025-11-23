const express = require("express");
const {
  getAllTeams,
  getTeam,
  createTeam,
  deleteTeam,
  editTeam,
} = require("../controllers/teamController");
const authMiddleware = require("../middlewares/authMiddleware");

const router = express();

router.get("/", authMiddleware, getAllTeams);
router.get("/:id", authMiddleware, getTeam);
router.post("/", authMiddleware, createTeam);
router.put("/:id", authMiddleware, editTeam);
router.delete("/:id", authMiddleware, deleteTeam);

module.exports = router;
