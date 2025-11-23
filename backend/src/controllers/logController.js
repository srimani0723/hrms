const { getLogsByOrganisation } = require("../Factory/logFactory");
const { errorResponce, successResponce } = require("../utils/responce");

const getAllLogs = async (req, res) => {
  try {
    const orgId = req.user.organisation_id;

    const result = await getLogsByOrganisation(orgId);

    return successResponce(res, "Logs fetched successfully", {
      data: result.rows,
    });
  } catch (error) {
    errorResponce(res, error.message || "Server Error", 400, error);
  }
};

module.exports = getAllLogs;
