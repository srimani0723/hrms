const db = require("../db");

const getAllEmployessByOrganisation = async (organisation_id) => {
  // const query = `
  //       SELECT *
  //       FROM employees
  //       WHERE organisation_id = $1
  //   `;

  const query = `
    SELECT e.*, t.id AS team_id, t.name AS team_name
    FROM employees e
    LEFT JOIN employee_teams et ON e.id = et.employee_id
    LEFT JOIN teams t ON et.team_id = t.id
    WHERE e.organisation_id = $1
  `;

  return await db.query(query, [organisation_id]);
};

const getEmployeeById = async (id) => {
  const query = `
        SELECT *
        FROM employees
        WHERE id = $1
    `;

  return await db.query(query, [id]);
};

const createNewEmployee = async (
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
) => {
  const query = `
        INSERT INTO employees(organisation_id, first_name, last_name, email, phone, designation, department, job_level,location, salary, gender)
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)
        RETURNING *
    `;

  return await db.query(query, [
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
  ]);
};

const pick = (current, prev) =>
  current !== undefined && current !== null ? current : prev;

const updateEmployee = async (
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
) => {
  const findEmployee = await getEmployeeById(id);

  if (findEmployee.rowCount === 0) throw new Error("Employee Not Found");

  const prevData = findEmployee.rows[0];

  const query = `
        UPDATE employees
        SET organisation_id = $1,
            first_name = $2,
            last_name = $3,
            email = $4,
            phone = $5,
            designation = $7,
            department = $8,
            job_level = $9,
            location = $10,
            salary = $11,
            gender = $12
        WHERE id = $6
        RETURNING *
    `;

  return await db.query(query, [
    (organisation_id = pick(organisation_id, prevData.organisation_id)),
    (first_name = pick(first_name, prevData.first_name)),
    (last_name = pick(last_name, prevData.last_name)),
    (email = pick(email, prevData.email)),
    (phone = pick(phone, prevData.phone)),
    id,
    (designation = pick(designation, prevData.designation)),
    (department = pick(department, prevData.department)),
    (job_level = pick(job_level, prevData.job_level)),
    (location = pick(location, prevData.location)),
    (salary = pick(salary, prevData.salary)),
    (gender = pick(gender, prevData.gender)),
  ]);
};

const deleteEmployeeById = async (id) => {
  const query = `
        DELETE FROM employees
        WHERE id = $1
        RETURNING *
    `;

  return await db.query(query, [id]);
};

module.exports = {
  getAllEmployessByOrganisation,
  getEmployeeById,
  createNewEmployee,
  updateEmployee,
  deleteEmployeeById,
};
