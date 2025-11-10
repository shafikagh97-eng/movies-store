//validate request body
function validationMiddleware(err, req, res, next) {
  if (err.name === "ValidationError") {
    const message = Object.values(err.errors).map((val) => val.message);
    return res.status(400).json({
      success: false,
      error: message,
    });
  }
  next();
}
module.exports = validationMiddleware;
