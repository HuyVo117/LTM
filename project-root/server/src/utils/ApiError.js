class ApiError extends Error {
  constructor(statusCode = 500, message = 'Internal Error') {
    super(message);
    this.statusCode = statusCode;
  }
}
module.exports = ApiError;
