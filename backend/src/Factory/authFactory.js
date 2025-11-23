const db = require("../db");

const findOrganisationByName = async (organisationName) => {
  const findOrgQuery = `
      SELECT *
      FROM organisations
      WHERE name = $1
    `;

  return await db.query(findOrgQuery, [organisationName]);
};

const findUserByEmailAndOrganisation = async (email, organisation_id) => {
  // finding user if exist
  const findUserQuery = `
    SELECT *
    FROM users
    WHERE email = $1
      AND organisation_id = $2`;

  return await db.query(findUserQuery, [
    email.trim().toLowerCase(),
    organisation_id,
  ]);
};

module.exports = { findOrganisationByName, findUserByEmailAndOrganisation };
