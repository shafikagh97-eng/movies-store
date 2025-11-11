const Movie = require("../models/Movie");
const Genre = require("../models/Genre");
//Validate if movie/genre exists before update/delete
exports.validationMiddleware = (modelType) => {
  return async (req, res, next) => {
    try {
      const id = req.params.id;

      let document;
      if (modelType === "movie") {
        document = await Movie.findById(id);
      } else if (modelType === "genre") {
        document = await Genre.findById(id);
      }

      if (!document) {
        return res.status(404).json({
          success: false,
          message: `the ${modelType} not found`,
        });
      }
      next();
    } catch (error) {
      next(error);
    }
  };
};
