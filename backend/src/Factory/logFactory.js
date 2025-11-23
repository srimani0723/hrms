const db = require("../db");

const getLogsByOrganisation = async (organisation_id) => {
  const query = `
    SELECT 
      id,
      organisation_id,
      user_id,
      action,
      timestamp
    FROM logs
    WHERE organisation_id = $1
    ORDER BY timestamp DESC;
  `;

  return db.query(query, [organisation_id]);
};

module.exports = { getLogsByOrganisation };
