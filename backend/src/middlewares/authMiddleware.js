const { verifyToken } = require("../utils/jwt");

module.exports = (req, res, next) => {
  console.log(req);
  const authHeader = req.headers["authorization"];
  if (!authHeader)
    return res.status(401).json({
      error: "No token provided",
    });

  const token = authHeader.split(" ")[1];
  const decoded = verifyToken(token);
  if (!decoded)
    return res.status(401).json({
      error: "Invalid token",
    });

  console.log("auth successful");

  req.user = { id: decoded.id, organisation_id: decoded.organisation_id };
  next();
};
