const express = require("express");
require("dotenv").config();
const cors = require("cors");

const authRoute = require("./routes/authRoute");
const employeesRoute = require("./routes/employeesRoute");
const teamsRoute = require("./routes/teamsRoute");
const employeeTeamsRoute = require("./routes/employeeTeamsRoute");
const logRoute = require("./routes/logRoute");

const app = express();

app.use(express.json());
app.use(cors());

app.use("/api/auth", authRoute);
app.use("/api/employees", employeesRoute);
app.use("/api/teams", teamsRoute);
app.use("/api/teams", employeeTeamsRoute);
app.use("/api/logs", logRoute);

app.get("/", (req, res) => {
  res.status(200).json({
    status: "success",
    message: "Welcome! This is HRMS backend",
  });
});

const PORT = process.env.PORT;

app.listen(PORT, () => {
  console.log(`Server running at PORT: ${PORT}`);
});

module.exports = app;
