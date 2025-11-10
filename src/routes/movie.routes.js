const express = require("express");
const router = express.Router();
const movieController = require("../controllers/movie.controller");
const { checkExistence } = require("../middlewares/checkExistence");
const checkGenre = require("../middlewares/checkGenre");

router.get("/", movieController.getAllMovies);
router.post("/", checkGenre, movieController.createMovie);
router.get("/:id", movieController.getMovieById);
router.put("/:id", checkExistence("movie"), movieController.updateMovie);
router.delete("/:id", checkExistence("movie"), movieController.deleteMovie);
router.get("/genre/:genreId", movieController.getMoviesByGenre);

module.exports = router;
