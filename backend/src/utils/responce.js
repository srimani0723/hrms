const successResponce = (res, message, data = {}, statusCode = 200) => {
  return res.status(statusCode).json({
    status: "success",
    message,
    ...data,
  });
};

const errorResponce = (res, message, statusCode = 400, error = {}) => {
  return res.status(statusCode).json({
    status: "failure",
    message,
    error,
  });
};

module.exports = { successResponce, errorResponce };
