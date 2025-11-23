const {
  getAllTeamByOrganisation,
  getTeamById,
  createNewTeam,
  updateTeam,
  deleteTeamById,
} = require("../Factory/teamFactory");
const { errorResponce, successResponce } = require("../utils/responce");
const logRegister = require("../Factory/logRegister");

const getAllTeams = async (req, res) => {
  try {
    const { organisation_id } = req.user;

    const result = await getAllTeamByOrganisation(organisation_id);

    if (result.rowCount === 0) throw new Error("No Teams Found");

    await logRegister(
      req.user.organisation_id,
      req.user.id,
      `Fetched all teams data`
    );

    successResponce(res, "Teams Found", { data: result.rows });
  } catch (error) {
    errorResponce(res, error.message, 500, error);
  }
};

const getTeam = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await getTeamById(id);

    if (result.rowCount === 0) throw new Error("Team Not Found");

    await logRegister(
      req.user.organisation_id,
      req.user.id,
      `Fetched team-${id} data`
    );

    successResponce(res, "Team Found", { data: result.rows[0] });
  } catch (error) {
    errorResponce(res, error.message || "Server Error", 500, error);
  }
};

const createTeam = async (req, res) => {
  try {
    const { organisation_id, name, description } = req.body;

    const added = await createNewTeam(organisation_id, name, description);

    if (added.rowCount === 0) throw new Error("Not able to create Team");

    await logRegister(
      req.user.organisation_id,
      req.user.id,
      `New Team created ${added.rows[0].id}`
    );
    successResponce(res, "Team created", { data: added.rows[0] });
  } catch (error) {
    errorResponce(res, error.message || "Server Error", 500, error);
  }
};

const editTeam = async (req, res) => {
  try {
    const { organisation_id, name, description } = req.body;
    const { id } = req.params;

    const added = await updateTeam(id, organisation_id, name, description);

    if (added.rowCount === 0) throw new Error("Not able to create Team");

    await logRegister(
      req.user.organisation_id,
      req.user.id,
      `Team-${id} details edited `
    );
    successResponce(res, "Team details updated", { data: added.rows[0] });
  } catch (error) {
    errorResponce(res, error.message || "Server Error", 500, error);
  }
};

const deleteTeam = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await deleteTeamById(id);

    if (result.rowCount === 0) throw new Error("Team Not Found");

    await logRegister(
      req.user.organisation_id,
      req.user.id,
      `Team-${id} deleted `
    );
    successResponce(res, "Team deleted", { data: result.rows[0] });
  } catch (error) {
    errorResponce(res, error.message || "Server Error", 500, error);
  }
};

module.exports = { getAllTeams, getTeam, createTeam, deleteTeam, editTeam };
