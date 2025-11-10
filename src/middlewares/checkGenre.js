const Genre = require("../models/Genre");
//When creating a movie, validate that the genre ID exists
const checkGenre = async (req, res, next) => {
  const genreId = await Genre.findById(req.body.genre);
  if (!genreId) {
    return res.status(404).json({
      success: false,
      message: "genre not exist",
    });
  }
  next();
};
module.exports = checkGenre;
