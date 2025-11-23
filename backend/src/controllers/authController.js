const db = require("../db");
const {
  findUserByEmailAndOrganisation,
  findOrganisationByName,
} = require("../Factory/authFactory");

const logRegister = require("../Factory/logRegister");

const { hashPassword, comparePassword } = require("../utils/hash");
const { generateToken } = require("../utils/jwt");
const { successResponce, errorResponce } = require("../utils/responce");

const register = async (req, res) => {
  try {
    const { organisationName, name, email, password, confirmPassword } =
      req.body;

    if (password != confirmPassword)
      return errorResponce(res, "Passwords do not match", 400);

    const findOrg = await findOrganisationByName(organisationName);

    let org;

    if (findOrg.rowCount === 0) {
      // create organisation
      const createOrganisationQuery = `
      INSERT
      INTO organisations(name)
        VALUES ($1)
      RETURNING *`;

      const orgResult = await db.query(createOrganisationQuery, [
        organisationName,
      ]);

      org = orgResult.rows[0];
    } else {
      org = findOrg.rows[0];
    }

    const password_hash = await hashPassword(password);

    const createUserQuery = `
      INSERT INTO users(organisation_id,name,email,password_hash)
      VALUES ($1, $2, $3, $4)
      RETURNING *
    `;

    // create user
    try {
      const userResult = await db.query(createUserQuery, [
        org.id,
        name,
        email,
        password_hash,
      ]);

      const user = userResult.rows[0];

      // create log
      await logRegister(
        org.id,
        user.id,
        `User ${user.id} created organisation ${org.id}`
      );

      const token = generateToken({ id: user.id, organisation_id: org.id });

      successResponce(res, "Organisation registered", { token, user });
    } catch (error) {
      if (error.code === "23505")
        return errorResponce(res, "Email already exists", 400, error);
      errorResponce(res, error.message, 400, error);
    }
  } catch (error) {
    errorResponce(res, error.message, 500, error);
  }
};

const login = async (req, res) => {
  try {
    const { email, organisation_id, password, confirmPassword } = req.body;

    if (!email || !organisation_id || !password || !comparePassword) {
      return res.errorResponce(
        res,
        "Email,Password and Organisation required*"
      );
    }

    if (password != confirmPassword)
      return errorResponce(res, "Passwords do not match", 400);

    // console.log("ok");
    const finduser = await findUserByEmailAndOrganisation(
      email,
      organisation_id
    );

    if (finduser.rowCount === 0)
      return errorResponce(res, "User not found for this organisation");

    const user = finduser.rows[0];

    const match = await comparePassword(password, user.password_hash);

    if (!match) return errorResponce(res, "Invalid credentials", 401);

    await logRegister(
      user.organisation_id,
      user.id,
      `User ${user.id} logged In`
    );

    const token = generateToken({
      id: user.id,
      organisation_id: user.organisation_id,
    });

    successResponce(res, "Login Success", { token, user });
  } catch (error) {
    errorResponce(res, "Server Error", 500, error);
  }
};

module.exports = { register, login };
