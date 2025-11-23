const db = require("../db");

const assignEmployeesToTeamByIds = async (teamId, ids) => {
  const query = `
      INSERT INTO employee_teams (team_id, employee_id)
      SELECT $1, UNNEST($2::int[])
      ON CONFLICT (employee_id, team_id) DO NOTHING
      RETURNING *;
    `;

  return await db.query(query, [teamId, ids]);
};

const unAssignEmployeesToTeamByIds = async (teamId, ids) => {
  const query = `
      DELETE FROM employee_teams
      WHERE team_id = $1
        AND employee_id = ANY($2::int[])
      RETURNING *;
    `;

  return await db.query(query, [teamId, ids]);
};

module.exports = { assignEmployeesToTeamByIds, unAssignEmployeesToTeamByIds };
