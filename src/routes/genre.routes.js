const express = require("express");
const router = express.Router();
const genreController = require("../controllers/genre.controller");
const { checkExistence } = require("../middlewares/checkExistence");
router.get("/", genreController.getAllGenres);
router.post("/", genreController.createNewGenre);
router.get("/:id", genreController.getGenreByid);
router.put("/:id", checkExistence("genre"), genreController.updateGenre);
router.delete("/:id", checkExistence("genre"), genreController.deleteGenre);

module.exports = router;
