const { errorResponce, successResponce } = require("../utils/responce");
const {
  getAllEmployessByOrganisation,
  getEmployeeById,
  createNewEmployee,
  updateEmployee,
  deleteEmployeeById,
} = require("../Factory/employessFactory");
const logRegister = require("../Factory/logRegister");

const getAllEmployees = async (req, res) => {
  try {
    const { organisation_id } = req.user;

    const result = await getAllEmployessByOrganisation(organisation_id);

    if (result.rowCount === 0) throw new Error("No Employees Found");

    await logRegister(
      req.user.organisation_id,
      req.user.id,
      `Fetched all employees data`
    );

    successResponce(res, "Employees Found", { data: result.rows });
  } catch (error) {
    errorResponce(res, error.message, 500, error);
  }
};

const getEmployee = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await getEmployeeById(id);

    if (result.rowCount === 0) throw new Error("Employee Not Found");

    await logRegister(
      req.user.organisation_id,
      req.user.id,
      `Fetched employee by employeeId ${id} data`
    );

    successResponce(res, "Employee Found", { data: result.rows[0] });
  } catch (error) {
    errorResponce(res, error.message || "Server Error", 500, error);
  }
};

const createEmployee = async (req, res) => {
  try {
    const {
      organisation_id,
      first_name,
      last_name,
      email,
      phone,
      designation,
      department,
      job_level,
      location,
      salary,
      gender,
    } = req.body;

    const added = await createNewEmployee(
      organisation_id,
      first_name,
      last_name,
      email,
      phone,
      designation,
      department,
      job_level,
      location,
      salary,
      gender
    );

    if (added.rowCount === 0) throw new Error("Not able to create Employee");

    await logRegister(
      req.user.organisation_id,
      req.user.id,
      `New employee created with ${added.rows[0].id}`
    );

    successResponce(res, "Employee created", { data: added.rows[0] });
  } catch (error) {
    errorResponce(res, error.message || "Server Error", 500, error);
  }
};

const editEmployee = async (req, res) => {
  try {
    const {
      organisation_id,
      first_name,
      last_name,
      email,
      phone,
      designation,
      department,
      job_level,
      location,
      salary,
      gender,
    } = req.body;
    const { id } = req.params;

    const added = await updateEmployee(
      organisation_id,
      first_name,
      last_name,
      email,
      phone,
      id,
      designation,
      department,
      job_level,
      location,
      salary,
      gender
    );

    if (added.rowCount === 0) throw new Error("Not able to create Employee");

    await logRegister(
      req.user.organisation_id,
      req.user.id,
      `employee-${id} details edited`
    );
    successResponce(res, "Employee details updated", { data: added.rows[0] });
  } catch (error) {
    errorResponce(res, error.message || "Server Error", 500, error);
  }
};

const deleteEmployee = async (req, res) => {
  try {
    const { id } = req.params;

    const result = await deleteEmployeeById(id);

    if (result.rowCount === 0) throw new Error("Employee Not Found");

    await logRegister(
      req.user.organisation_id,
      req.user.id,
      `employee-${id} deleted`
    );
    successResponce(res, "Employee deleted", { data: result.rows[0] });
  } catch (error) {
    errorResponce(res, error.message || "Server Error", 500, error);
  }
};

module.exports = {
  getAllEmployees,
  getEmployee,
  createEmployee,
  editEmployee,
  deleteEmployee,
};
