const bcrypt = require("bcrypt");

exports.hashPassword = async (plainPassword) => {
  return await bcrypt.hash(plainPassword, 10);
};

exports.comparePassword = async (plainPassword, hash) => {
  return await bcrypt.compare(plainPassword, hash);
};
