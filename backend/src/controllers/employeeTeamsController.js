const {
  assignEmployeesToTeamByIds,
  unAssignEmployeesToTeamByIds,
} = require("../Factory/employeeTeamsFactory");
const { errorResponce, successResponce } = require("../utils/responce");
const logRegister = require("../Factory/logRegister");

const normalizeIds = (employeeId, employeeIds) => {
  if (employeeIds !== undefined && employeeIds !== null) {
    return Array.isArray(employeeIds) ? employeeIds : [employeeIds];
  }

  if (employeeId !== undefined && employeeId !== null) return [employeeId];

  return [];
};

const assignEmployeesToTeam = async (req, res) => {
  try {
    const { teamId } = req.params;
    const { employeeId, employeeIds } = req.body;

    const ids = normalizeIds(employeeId, employeeIds);

    if (ids.length === 0)
      throw new Error("Provide employeeIds in body, must be a number or array");

    const result = await assignEmployeesToTeamByIds(teamId, ids);

    await logRegister(
      req.user.organisation_id,
      req.user.id,
      `Team - ${teamId} assigned Employee/s - ${ids.join()}`
    );

    successResponce(res, "Employees assigned to team", {
      assignedCount: result.rowCount,
      rows: result.rows,
    });
  } catch (error) {
    errorResponce(res, error.message || "Server Error", 400, error);
  }
};

const unAssignEmployeesToTeam = async (req, res) => {
  try {
    const { teamId } = req.params;
    const { employeeId, employeeIds } = req.body;

    const ids = normalizeIds(employeeId, employeeIds);

    if (ids.length === 0)
      throw new Error("Provide employeeIds in body, must be a number or array");

    const result = await unAssignEmployeesToTeamByIds(teamId, ids);

    await logRegister(
      req.user.organisation_id,
      req.user.id,
      `Team - ${teamId} unassigned Employee/s - ${ids.join()}`
    );

    successResponce(res, "Employees assigned to team", {
      removedCount: result.rowCount,
      rows: result.rows,
    });
  } catch (error) {
    errorResponce(res, error.message || "Server Error", 400, error);
  }
};

module.exports = { assignEmployeesToTeam, unAssignEmployeesToTeam };
