const express = require("express");
const authMiddleware = require("../middlewares/authMiddleware");
const getAllLogs = require("../controllers/logController");
const router = express();

router.get("/all", authMiddleware, getAllLogs);

module.exports = router;
