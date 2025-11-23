// create log
const db = require("../db");

const logRegister = async (organisation_id, user_id, action) => {
  const logQuery = `
      INSERT INTO logs(organisation_id, user_id, action, timestamp)
      VALUES ($1,$2,$3,$4)
    `;

  return db.query(logQuery, [organisation_id, user_id, action, new Date()]);
};

module.exports = logRegister;
