const express = require("express");
const router = express.Router();
const movieController = require("../controllers/movie.controller");
const { validationMiddleware } = require("../middlewares/validationMiddleware");

router.get("/", movieController.getAllMovies);
router.post("/", movieController.createMovie);
router.get("/:id", movieController.getMovieById);
router.put("/:id", validationMiddleware("movie"), movieController.updateMovie);
router.delete(
  "/:id",
  validationMiddleware("movie"),
  movieController.deleteMovie
);
router.get("/genre/:genreId", movieController.getMoviesByGenre);

module.exports = router;
