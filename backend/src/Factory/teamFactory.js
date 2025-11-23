const db = require("../db");

const getAllTeamByOrganisation = async (team_id) => {
  const query = `
        SELECT *
        FROM teams
        WHERE organisation_id = $1
    `;

  return await db.query(query, [team_id]);
};

const getTeamById = async (id) => {
  const query = `
        SELECT *
        FROM teams
        WHERE id = $1
    `;

  return await db.query(query, [id]);
};

const createNewTeam = async (organisation_id, name, description) => {
  const query = `
        INSERT INTO teams(organisation_id,name, description)
        VALUES ($1, $2, $3)
        RETURNING *
    `;

  return await db.query(query, [organisation_id, name, description]);
};

const pick = (current, prev) =>
  current !== undefined && current !== null ? current : prev;

const updateTeam = async (id, organisation_id, name, description) => {
  const findEmployee = await getTeamById(id);

  if (findEmployee.rowCount === 0) throw new Error("Team Not Found");

  const prevData = findEmployee.rows[0];

  const query = `
        UPDATE teams
        SET organisation_id = $1,
            name = $2,
            description = $3
        WHERE id = $4
        RETURNING *
    `;

  return await db.query(query, [
    (organisation_id = pick(organisation_id, prevData.organisation_id)),
    (name = pick(name, prevData.name)),
    (description = pick(description, prevData.description)),
    id,
  ]);
};

const deleteTeamById = async (id) => {
  const query = `
        DELETE FROM teams
        WHERE id = $1
        RETURNING *
    `;

  return await db.query(query, [id]);
};

module.exports = {
  getAllTeamByOrganisation,
  getTeamById,
  createNewTeam,
  updateTeam,
  deleteTeamById,
};
